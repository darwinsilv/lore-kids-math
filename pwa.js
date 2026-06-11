// ======================================================
// PWA — Service Worker + Manifest (pwa.js)
// ======================================================

// ---- Manifest inline ----
(function injectManifest() {
  if (document.querySelector('link[rel="manifest"]')) return;

  const manifest = {
    name: 'Lore Kids: Math',
    short_name: 'LoreKids',
    description: 'Aprenda a tabuada numa aventura épica pelo Reino dos Números!',
    start_url: './',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#0D0B1E',
    theme_color: '#7B2FBE',
    categories: ['education', 'games', 'kids'],
    icons: [
      { src: 'icons/icon-72.png',  sizes: '72x72',   type: 'image/png', purpose: 'any maskable' },
      { src: 'icons/icon-96.png',  sizes: '96x96',   type: 'image/png', purpose: 'any maskable' },
      { src: 'icons/icon-128.png', sizes: '128x128', type: 'image/png', purpose: 'any maskable' },
      { src: 'icons/icon-144.png', sizes: '144x144', type: 'image/png', purpose: 'any maskable' },
      { src: 'icons/icon-152.png', sizes: '152x152', type: 'image/png', purpose: 'any maskable' },
      { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
      { src: 'icons/icon-384.png', sizes: '384x384', type: 'image/png', purpose: 'any maskable' },
      { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
    shortcuts: [
      {
        name: 'Continuar Aventura',
        short_name: 'Continuar',
        description: 'Retomar jogo salvo',
        url: './?action=continue',
        icons: [{ src: 'icons/icon-96.png', sizes: '96x96' }],
      },
      {
        name: 'Modo Duelo',
        short_name: 'Duelo',
        description: 'Jogar com 2 jogadores',
        url: './?action=duelo',
        icons: [{ src: 'icons/icon-96.png', sizes: '96x96' }],
      },
    ],
    screenshots: [],
    lang: 'pt-BR',
  };

  const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('link');
  link.rel = 'manifest';
  link.href = url;
  document.head.appendChild(link);

  // Meta tags PWA
  const metas = [
    { name: 'mobile-web-app-capable',         content: 'yes' },
    { name: 'apple-mobile-web-app-capable',    content: 'yes' },
    { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
    { name: 'apple-mobile-web-app-title',      content: 'LoreKids' },
    { name: 'application-name',                content: 'Lore Kids: Math' },
    { name: 'msapplication-TileColor',         content: '#0D0B1E' },
    { name: 'theme-color',                     content: '#7B2FBE' },
  ];
  metas.forEach(({ name, content }) => {
    if (document.querySelector(`meta[name="${name}"]`)) return;
    const m = document.createElement('meta');
    m.name = name; m.content = content;
    document.head.appendChild(m);
  });
})();

// ---- Service Worker inline (via Blob URL) ----
const SW_VERSION = 'lorekids-v1.2';
const SW_ASSETS = [
  './',
  './index.html',
  './modo-duelo.js',
  './painel-pais.js',
  './idiomas.js',
  './pwa.js',
  './modo-escola.js',
  'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Nunito:wght@400;700;900&display=swap',
];

const SW_CODE = `
const CACHE = '${SW_VERSION}';
const ASSETS = ${JSON.stringify(SW_ASSETS)};

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (!res || res.status !== 200 || res.type === 'opaque') return res;
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
        return res;
      }).catch(() => cached);
    })
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
`;

function registerSW() {
  if (!('serviceWorker' in navigator)) return;

  // Tenta registrar sw.js externo primeiro; se falhar, usa blob
  navigator.serviceWorker.register('./sw.js')
    .then(reg => {
      console.log('[PWA] SW registrado:', reg.scope);
      monitorSWUpdate(reg);
    })
    .catch(() => {
      // sw.js não existe — cria SW inline via blob
      const blob = new Blob([SW_CODE], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      navigator.serviceWorker.register(url)
        .then(reg => {
          console.log('[PWA] SW inline registrado');
          monitorSWUpdate(reg);
        })
        .catch(err => console.warn('[PWA] SW falhou:', err));
    });
}

function monitorSWUpdate(reg) {
  reg.addEventListener('updatefound', () => {
    const newWorker = reg.installing;
    newWorker.addEventListener('statechange', () => {
      if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
        showUpdateBanner();
      }
    });
  });
}

function showUpdateBanner() {
  if (document.getElementById('pwa-update-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'pwa-update-banner';
  banner.style.cssText = `
    position:fixed;bottom:0;left:0;right:0;background:linear-gradient(135deg,#7B2FBE,#4A90E2);
    color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;
    z-index:9999;font-family:'Nunito',sans-serif;font-size:.82rem;font-weight:700;
    animation:slideUp .3s ease;`;
  banner.innerHTML = `
    <span>🔄 Nova versão disponível!</span>
    <div style="display:flex;gap:8px">
      <button onclick="pwaUpdate()" style="background:#fff;color:#7B2FBE;border:none;
        border-radius:8px;padding:6px 12px;font-weight:900;cursor:pointer;font-size:.78rem">Atualizar</button>
      <button onclick="this.closest('#pwa-update-banner').remove()" style="background:rgba(255,255,255,.2);
        border:none;border-radius:8px;padding:6px 10px;color:#fff;cursor:pointer;font-size:.78rem">×</button>
    </div>`;
  document.body.appendChild(banner);
}

window.pwaUpdate = function() {
  navigator.serviceWorker.getRegistration().then(reg => {
    if (reg && reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    window.location.reload();
  });
};

// ---- Install prompt (A2HS) ----
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  showInstallBanner();
});

function showInstallBanner() {
  if (document.getElementById('pwa-install-banner')) return;
  if (window.matchMedia('(display-mode: standalone)').matches) return;

  const banner = document.createElement('div');
  banner.id = 'pwa-install-banner';
  banner.style.cssText = `
    position:fixed;top:0;left:0;right:0;background:linear-gradient(135deg,#1A1040,#0D0B1E);
    border-bottom:1px solid rgba(255,215,0,.3);color:#fff;padding:10px 14px;
    display:flex;align-items:center;justify-content:space-between;gap:8px;
    z-index:9999;font-family:'Nunito',sans-serif;font-size:.78rem;`;
  banner.innerHTML = `
    <span>📲 <b>Instalar Lore Kids</b> no seu dispositivo?</span>
    <div style="display:flex;gap:6px;flex-shrink:0">
      <button onclick="pwaInstall()" style="background:linear-gradient(135deg,#FFD700,#FF6600);
        color:#0D0B1E;border:none;border-radius:8px;padding:6px 12px;
        font-weight:900;cursor:pointer;font-size:.75rem">Instalar</button>
      <button onclick="this.closest('#pwa-install-banner').remove()" style="background:rgba(255,255,255,.1);
        border:none;border-radius:8px;padding:6px 9px;color:#fff;cursor:pointer;font-size:.75rem">×</button>
    </div>`;
  document.body.appendChild(banner);
}

window.pwaInstall = function() {
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.remove();
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.then(choice => {
    if (choice.outcome === 'accepted') console.log('[PWA] Instalado!');
    deferredInstallPrompt = null;
  });
};

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.remove();
  const msg = document.createElement('div');
  msg.style.cssText = `position:fixed;top:14px;left:50%;transform:translateX(-50%);
    background:rgba(0,255,136,.15);border:1px solid #00FF88;border-radius:10px;
    color:#00FF88;padding:10px 18px;font-family:'Nunito',sans-serif;font-weight:900;
    font-size:.8rem;z-index:9999;animation:fadeIn .3s ease`;
  msg.textContent = '✅ Lore Kids instalado com sucesso!';
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);
});

// ---- Inicialização ----
window.addEventListener('load', () => {
  // Handle ?action= shortcuts
  const params = new URLSearchParams(window.location.search);
  const action = params.get('action');
  if (action === 'continue' && typeof continueGame === 'function') {
    setTimeout(continueGame, 300);
  } else if (action === 'duelo' && typeof openDuelo === 'function') {
    setTimeout(openDuelo, 300);
  }

  setTimeout(registerSW, 1000);
});
