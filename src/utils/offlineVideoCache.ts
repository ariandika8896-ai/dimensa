const VIDEO_CACHE_NAME = 'dimensa-offline-video-v3';
const LEGACY_VIDEO_CACHE_NAMES = ['dimensa-offline-video-v1', 'dimensa-offline-video-v2'];
const IDB_NAME = 'dimensa-offline-video-db-v3';
const LEGACY_IDB_NAMES = ['dimensa-offline-video-db', 'dimensa-offline-video-db-v2'];
const IDB_STORE_NAME = 'videos';
const PREFETCH_CHUNK_BYTES = 4 * 1024 * 1024; // 4 MiB per Range request (well below Cloud Run 32 MiB limit)
const CHUNK_TIMEOUT_MS = 20000;

const inFlightPrefetches = new Map<string, Promise<boolean>>();
const inFlightDownloads = new Map<string, Promise<Blob | null>>();
let swRegistrationPromise: Promise<ServiceWorkerRegistration | null> | null = null;
let legacyCleanupDone = false;

function cleanupLegacyVideoStorage(): void {
  if (legacyCleanupDone || typeof window === 'undefined') return;
  legacyCleanupDone = true;
  if (typeof caches !== 'undefined') {
    for (const oldName of LEGACY_VIDEO_CACHE_NAMES) {
      void caches.delete(oldName).catch(() => {});
    }
  }
  if (typeof indexedDB !== 'undefined') {
    for (const oldDb of LEGACY_IDB_NAMES) {
      try {
        indexedDB.deleteDatabase(oldDb);
      } catch {
        // Ignore legacy IDB cleanup errors
      }
    }
  }
}

function toCanonicalUrl(src: string): string {
  if (typeof window === 'undefined') return src;
  try {
    const parsed = new URL(src, window.location.origin);
    return `${parsed.origin}${parsed.pathname}${parsed.search}`;
  } catch {
    return src;
  }
}

function hasMp4FtypSignature(bytes: Uint8Array): boolean {
  if (bytes.length < 8) return false;
  // ISO BMFF box header: [size: 4 bytes][type='ftyp': 4 bytes]
  return bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70;
}

async function isValidMp4Blob(blob: Blob | null | undefined): Promise<boolean> {
  if (!blob || blob.size < 1024) return false;
  const type = (blob.type || '').toLowerCase();
  if (type.includes('text/html') || type.includes('application/json')) {
    return false;
  }
  try {
    const headerBuf = await blob.slice(0, 16).arrayBuffer();
    return hasMp4FtypSignature(new Uint8Array(headerBuf));
  } catch {
    return false;
  }
}

export function registerVideoServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return Promise.resolve(null);
  }
  cleanupLegacyVideoStorage();
  if (swRegistrationPromise) {
    return swRegistrationPromise;
  }

  swRegistrationPromise = navigator.serviceWorker
    .register('/sw-video.js', { scope: '/' })
    .then((reg) => reg)
    .catch(() => null);

  return swRegistrationPromise;
}

function openVideoIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(IDB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
          db.createObjectStore(IDB_STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readBlobFromIdb(key: string): Promise<Blob | null> {
  const db = await openVideoIdb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const result = req.result;
        resolve(result instanceof Blob ? result : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeBlobToIdb(key: string, blob: Blob): Promise<boolean> {
  const db = await openVideoIdb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.put(blob, key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function deleteBlobFromIdb(key: string): Promise<void> {
  const db = await openVideoIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function hasBlobInIdb(key: string): Promise<boolean> {
  const db = await openVideoIdb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.getKey(key);
      req.onsuccess = () => resolve(req.result !== undefined);
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function evictOfflineVideo(src: string): Promise<void> {
  if (!src || src.startsWith('blob:') || src.startsWith('data:')) return;
  const key = toCanonicalUrl(src);
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(VIDEO_CACHE_NAME);
      await cache.delete(key);
    } catch {
      // Ignore cache deletion error
    }
  }
  await deleteBlobFromIdb(key);
}

export async function hasOfflineVideo(src: string): Promise<boolean> {
  cleanupLegacyVideoStorage();
  if (!src || src.startsWith('blob:') || src.startsWith('data:')) return true;
  const key = toCanonicalUrl(src);

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(VIDEO_CACHE_NAME);
      const match = await cache.match(key);
      if (match) return true;
    } catch {
      // Fall through to IndexedDB check
    }
  }

  return hasBlobInIdb(key);
}

export async function getOfflineVideoBlobUrl(src: string): Promise<string | null> {
  cleanupLegacyVideoStorage();
  if (!src || src.startsWith('blob:') || src.startsWith('data:')) return null;
  const key = toCanonicalUrl(src);

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(VIDEO_CACHE_NAME);
      const match = await cache.match(key);
      if (match) {
        const blob = await match.blob();
        if (await isValidMp4Blob(blob)) {
          return URL.createObjectURL(blob);
        }
        await cache.delete(key).catch(() => {});
      }
    } catch {
      // Fall through to IndexedDB
    }
  }

  const idbBlob = await readBlobFromIdb(key);
  if (idbBlob) {
    if (await isValidMp4Blob(idbBlob)) {
      return URL.createObjectURL(idbBlob);
    }
    await deleteBlobFromIdb(key);
  }

  return null;
}

async function storeOfflineVideoBlob(canonicalUrl: string, blob: Blob): Promise<boolean> {
  let savedToCache = false;
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(VIDEO_CACHE_NAME);
      const response = new Response(blob, {
        status: 200,
        headers: {
          'Content-Type': blob.type || 'video/mp4',
          'Content-Length': String(blob.size),
          'Accept-Ranges': 'bytes',
        },
      });
      await cache.put(canonicalUrl, response);
      savedToCache = true;
    } catch {
      savedToCache = false;
    }
  }

  if (savedToCache) {
    return true;
  }

  return writeBlobToIdb(canonicalUrl, blob);
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  externalSignal?: AbortSignal
): Promise<Response> {
  const controller = new AbortController();
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    window.clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

export async function prefetchImageForOffline(src?: string): Promise<void> {
  if (!src || src.startsWith('blob:') || src.startsWith('data:')) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  if (typeof caches === 'undefined') return;

  const key = toCanonicalUrl(src);
  try {
    const cache = await caches.open(VIDEO_CACHE_NAME);
    const existing = await cache.match(key);
    if (existing) return;

    const response = await fetchWithTimeout(key, { credentials: 'include' }, 10000);
    const ct = (response.headers.get('content-type') || '').toLowerCase();
    if (response.ok && response.status === 200 && ct.startsWith('image/')) {
      await cache.put(key, response);
    }
  } catch {
    // Best-effort thumbnail caching
  }
}

async function downloadValidMp4Blob(
  canonicalUrl: string,
  options?: {
    signal?: AbortSignal;
    onProgress?: (percent: number) => void;
    paceDelayMs?: number;
  }
): Promise<Blob | null> {
  if (options?.signal?.aborted) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return null;
  }

  const existingDownload = inFlightDownloads.get(canonicalUrl);
  if (existingDownload) {
    return existingDownload;
  }

  const paceDelayMs = options?.paceDelayMs ?? 0;

  const task = (async (): Promise<Blob | null> => {
    try {
      const chunks: ArrayBuffer[] = [];
      let offset = 0;
      let totalSize: number | null = null;
      let contentType = 'video/mp4';

      while (totalSize === null || offset < totalSize) {
        if (options?.signal?.aborted) return null;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;

        const rangeEnd =
          totalSize !== null
            ? Math.min(totalSize - 1, offset + PREFETCH_CHUNK_BYTES - 1)
            : offset + PREFETCH_CHUNK_BYTES - 1;

        const response = await fetchWithTimeout(
          canonicalUrl,
          {
            credentials: 'include',
            headers: {
              Range: `bytes=${offset}-${rangeEnd}`,
            },
          },
          CHUNK_TIMEOUT_MS,
          options?.signal
        );

        const respContentType = (response.headers.get('content-type') || '').toLowerCase();
        if (
          !response.ok ||
          (response.status !== 200 && response.status !== 206) ||
          respContentType.includes('text/html') ||
          respContentType.includes('application/json')
        ) {
          return null;
        }

        if (offset > 0 && response.status !== 206) {
          return null;
        }

        if (respContentType.startsWith('video/')) {
          contentType = respContentType.split(';')[0].trim();
        }

        const buf = await response.arrayBuffer();
        if (buf.byteLength === 0) {
          break;
        }

        if (offset === 0 && !hasMp4FtypSignature(new Uint8Array(buf, 0, Math.min(16, buf.byteLength)))) {
          return null;
        }

        chunks.push(buf);

        if (response.status === 200) {
          totalSize = buf.byteLength;
          offset = buf.byteLength;
          options?.onProgress?.(100);
          break;
        }

        const contentRange = response.headers.get('content-range');
        if (contentRange) {
          const match = /^bytes\s+\d+-\d+\/(\d+)$/i.exec(contentRange.trim());
          if (match) {
            totalSize = Number.parseInt(match[1], 10);
          }
        }

        offset += buf.byteLength;
        if (totalSize !== null && totalSize > 0) {
          options?.onProgress?.(Math.min(99, Math.round((offset / totalSize) * 100)));
        }

        if (totalSize === null && buf.byteLength < PREFETCH_CHUNK_BYTES) {
          totalSize = offset;
          options?.onProgress?.(100);
          break;
        }

        if (paceDelayMs > 0 && (totalSize === null || offset < totalSize)) {
          await new Promise((resolve) => window.setTimeout(resolve, paceDelayMs));
        }
      }

      if (chunks.length === 0) return null;
      const assembled = new Blob(chunks, { type: contentType });
      if (totalSize !== null && assembled.size < totalSize) {
        return null;
      }
      if (!(await isValidMp4Blob(assembled))) {
        return null;
      }
      options?.onProgress?.(100);
      return assembled;
    } catch {
      return null;
    } finally {
      inFlightDownloads.delete(canonicalUrl);
    }
  })();

  inFlightDownloads.set(canonicalUrl, task);
  return task;
}

/**
 * Fetches an MP4 via credentialed JS fetch() (preserving cross-site iframe cookies)
 * and returns a playable Blob URL even when persistent Cache/IndexedDB storage is restricted.
 */
export async function fetchVideoAsBlobUrl(
  src: string,
  options?: {
    signal?: AbortSignal;
    onProgress?: (percent: number) => void;
    bypassCache?: boolean;
  }
): Promise<string | null> {
  cleanupLegacyVideoStorage();
  if (!src) return null;
  if (src.startsWith('blob:') || src.startsWith('data:')) return src;

  if (!options?.bypassCache) {
    const cachedUrl = await getOfflineVideoBlobUrl(src);
    if (cachedUrl) {
      options?.onProgress?.(100);
      return cachedUrl;
    }
  }

  const canonicalUrl = toCanonicalUrl(src);
  const blob = await downloadValidMp4Blob(canonicalUrl, {
    signal: options?.signal,
    onProgress: options?.onProgress,
    paceDelayMs: 0,
  });

  if (!blob || options?.signal?.aborted) {
    return null;
  }

  // Persist to offline storage best-effort; playback works from memory Blob even if storage quota is blocked
  void storeOfflineVideoBlob(canonicalUrl, blob).catch(() => {});
  return URL.createObjectURL(blob);
}

/**
 * Downloads and stores a video locally in 4 MiB Range chunks.
 * Callers should only run this when playback has ended so it never competes with active streaming.
 */
export function cacheVideoForOffline(
  src: string,
  options?: { signal?: AbortSignal }
): Promise<boolean> {
  cleanupLegacyVideoStorage();
  if (!src || src.startsWith('blob:') || src.startsWith('data:')) {
    return Promise.resolve(true);
  }
  const canonicalUrl = toCanonicalUrl(src);

  const existing = inFlightPrefetches.get(canonicalUrl);
  if (existing) {
    return existing;
  }

  const task = (async (): Promise<boolean> => {
    try {
      if (await hasOfflineVideo(canonicalUrl)) {
        return true;
      }
      const blob = await downloadValidMp4Blob(canonicalUrl, {
        signal: options?.signal,
        paceDelayMs: 40,
      });
      if (!blob) return false;
      return await storeOfflineVideoBlob(canonicalUrl, blob);
    } catch {
      return false;
    } finally {
      inFlightPrefetches.delete(canonicalUrl);
    }
  })();

  inFlightPrefetches.set(canonicalUrl, task);
  return task;
}
