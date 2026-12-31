const CACHE_NAME = 'feynman-english-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles/main.css',
  './js/app.js',
  './js/data/grammarData.js',
  './js/data/vocabData.js',
  './js/data/dialogData.js',
  './js/data/sentenceTiles.js',
  './js/data/sentenceTilesExtra.js',
  './js/components/tilePractice.js',
  './js/components/vocabFlow.js',
  './js/components/dialogFlow.js',
  './js/utils/storage.js',
  './js/utils/speech.js',
  './js/utils/feynmanEvaluator.js',
  './js/utils/sentenceScramble.js',
  './js/components/feynmanFlow.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // 網路優先：有網路時永遠取得最新內容（避免更新題庫後仍顯示舊版），離線時退回快取
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
