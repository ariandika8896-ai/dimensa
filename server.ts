import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import {
  generateGlobalQuizConfig,
  isValidGlobalQuizConfig,
  type GlobalQuizConfigPayload,
} from './src/game2d/globalQuizConfig.ts';

const PORT = Number(process.env.PORT) || 3000;
const CACHE_DIR = path.resolve(process.cwd(), '.quiz-cache');
const CACHE_FILE = path.join(CACHE_DIR, 'global-quiz-config.json');

function loadOrCreateGlobalQuizConfig(): GlobalQuizConfigPayload {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (isValidGlobalQuizConfig(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Re-generate below if cache file is unreadable or malformed
  }

  const generated = generateGlobalQuizConfig((maxExclusive) =>
    crypto.randomInt(0, Math.max(1, maxExclusive))
  );

  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(generated, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Unable to persist global quiz config cache:', err);
  }

  return generated;
}

const MAX_OPEN_RANGE_CHUNK_BYTES = 4 * 1024 * 1024; // 4 MiB per open-ended 206 chunk for fast startup & reliable Cloud Run streaming
const MAX_VIDEO_CHUNK_BYTES = 16 * 1024 * 1024; // 16 MiB hard cap per 206 chunk (well below Cloud Run 32 MiB limit)

function resolveVideoFilePath(requestPath: string): string | null {
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(requestPath);
  } catch {
    return null;
  }

  const normalized = decodedPath.replace(/^\/+/, '');
  if (!normalized || !normalized.toLowerCase().endsWith('.mp4')) {
    return null;
  }

  const candidateRoots =
    process.env.NODE_ENV === 'production'
      ? [path.resolve(process.cwd(), 'dist'), path.resolve(process.cwd(), 'public')]
      : [path.resolve(process.cwd(), 'public'), path.resolve(process.cwd(), 'dist')];

  for (const rootDir of candidateRoots) {
    const resolved = path.resolve(rootDir, normalized);
    if (!resolved.startsWith(rootDir + path.sep)) {
      continue;
    }
    try {
      const stat = fs.statSync(resolved);
      if (stat.isFile()) {
        return resolved;
      }
    } catch {
      // Try next root
    }
  }
  return null;
}

async function startServer() {
  const app = express();
  const globalQuizConfig = loadOrCreateGlobalQuizConfig();

  app.disable('x-powered-by');

  app.use((req, res, next) => {
    if (req.path === '/sw-video.js') {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
      res.setHeader('Service-Worker-Allowed', '/');
    }
    next();
  });

  // Dedicated MP4 streaming handler: guarantees video/mp4 MIME type, Accept-Ranges,
  // capped 206 chunk responses for Cloud Run compatibility, and 404 (not HTML) if missing.
  app.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || !req.path.toLowerCase().endsWith('.mp4')) {
      next();
      return;
    }

    const filePath = resolveVideoFilePath(req.path);
    if (!filePath) {
      res.status(404).json({ ok: false, error: 'Video file not found' });
      return;
    }

    let fileSize = 0;
    let mtimeMs = 0;
    try {
      const stat = fs.statSync(filePath);
      fileSize = stat.size;
      mtimeMs = stat.mtimeMs;
    } catch {
      res.status(404).json({ ok: false, error: 'Video file not found' });
      return;
    }

    const etag = `"${fileSize}-${Math.trunc(mtimeMs)}"`;
    const lastModified = new Date(mtimeMs).toUTCString();

    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('ETag', etag);
    res.setHeader('Last-Modified', lastModified);
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const rawRangeHeader = req.headers.range;
    const ifRangeHeader =
      typeof req.headers['if-range'] === 'string' ? req.headers['if-range'].trim() : '';
    const rangeMatchesIfRange =
      !ifRangeHeader || ifRangeHeader === etag || ifRangeHeader === lastModified;
    const rangeHeader = rangeMatchesIfRange ? rawRangeHeader : undefined;

    if (!rangeHeader && req.headers['if-none-match'] === etag) {
      res.status(304).end();
      return;
    }

    if (req.method === 'HEAD') {
      res.setHeader('Content-Length', String(fileSize));
      res.status(200).end();
      return;
    }

    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
      if (!match) {
        res.setHeader('Content-Range', `bytes */${fileSize}`);
        res.status(416).end();
        return;
      }

      const startRaw = match[1];
      const endRaw = match[2];
      let start = startRaw ? Number.parseInt(startRaw, 10) : 0;
      let requestedEnd = endRaw ? Number.parseInt(endRaw, 10) : fileSize - 1;

      if (!startRaw && endRaw) {
        // Suffix byte range: bytes=-N
        const suffixLen = Number.parseInt(endRaw, 10);
        start = Math.max(0, fileSize - suffixLen);
        requestedEnd = fileSize - 1;
      }

      if (
        !Number.isFinite(start) ||
        !Number.isFinite(requestedEnd) ||
        start < 0 ||
        start >= fileSize ||
        requestedEnd < start
      ) {
        res.setHeader('Content-Range', `bytes */${fileSize}`);
        res.status(416).end();
        return;
      }

      const chunkCap = endRaw ? MAX_VIDEO_CHUNK_BYTES : MAX_OPEN_RANGE_CHUNK_BYTES;
      const end = Math.min(fileSize - 1, requestedEnd, start + chunkCap - 1);
      const chunkSize = end - start + 1;

      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
      res.setHeader('Content-Length', String(chunkSize));

      const stream = fs.createReadStream(filePath, { start, end, highWaterMark: 256 * 1024 });
      const cleanup = () => {
        if (!stream.destroyed) stream.destroy();
      };
      req.on('aborted', cleanup);
      res.on('close', cleanup);
      stream.on('error', () => {
        if (!res.headersSent) res.status(500).end();
        else res.end();
      });
      stream.pipe(res);
      return;
    }

    res.status(200);
    res.setHeader('Content-Length', String(fileSize));
    const stream = fs.createReadStream(filePath, { highWaterMark: 256 * 1024 });
    const cleanup = () => {
      if (!stream.destroyed) stream.destroy();
    };
    req.on('aborted', cleanup);
    res.on('close', cleanup);
    stream.on('error', () => {
      if (!res.headersSent) res.status(500).end();
      else res.end();
    });
    stream.pipe(res);
  });

  app.get('/api/quiz-config', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.json({
      ok: true,
      config: globalQuizConfig,
    });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, configId: globalQuizConfig.configId });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/assets/')) {
        res.status(404).end();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Knock Quiz server listening on http://0.0.0.0:${PORT} (quiz config: ${globalQuizConfig.configId})`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start Knock Quiz server:', err);
  process.exit(1);
});
