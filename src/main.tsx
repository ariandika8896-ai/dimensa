import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { initGlobalQuizConfig } from './game2d/globalQuizStore.ts';
import { registerVideoServiceWorker } from './utils/offlineVideoCache.ts';
import './index.css';

void registerVideoServiceWorker();

initGlobalQuizConfig().finally(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});
