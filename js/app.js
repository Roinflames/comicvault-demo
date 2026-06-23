'use strict';

// ── Mock Data ──────────────────────────────────────────────────────────────
const MOCK_COMICS = [
  { id: 1, title: "Noche sin Fronteras", cover: "https://picsum.photos/seed/c01/300/420", category: "BL", rating: 4.9, views: 245800, pages: 52, author: "SilverPen", updated: "2026-06-21", badge: "hot" },
  { id: 2, title: "Susurros en la Oscuridad", cover: "https://picsum.photos/seed/c02/300/420", category: "GL", rating: 4.7, views: 189400, pages: 38, author: "NightInk", updated: "2026-06-20", badge: "" },
  { id: 3, title: "El Contrato", cover: "https://picsum.photos/seed/c03/300/420", category: "BL", rating: 4.8, views: 312000, pages: 64, author: "Mara_Art", updated: "2026-06-19", badge: "hot" },
  { id: 4, title: "Verano Eterno", cover: "https://picsum.photos/seed/c04/300/420", category: "Romance", rating: 4.5, views: 98700, pages: 44, author: "DrawerX", updated: "2026-06-18", badge: "new" },
  { id: 5, title: "Bajo la Lluvia", cover: "https://picsum.photos/seed/c05/300/420", category: "GL", rating: 4.6, views: 143200, pages: 30, author: "PaperMoon", updated: "2026-06-17", badge: "" },
  { id: 6, title: "Secretos de Medianoche", cover: "https://picsum.photos/seed/c06/300/420", category: "LGBTQ+", rating: 4.4, views: 76500, pages: 40, author: "ArtMaestro", updated: "2026-06-16", badge: "new" },
  { id: 7, title: "Lazos Prohibidos", cover: "https://picsum.photos/seed/c07/300/420", category: "BL", rating: 4.9, views: 421000, pages: 80, author: "VoidBrush", updated: "2026-06-15", badge: "hot" },
  { id: 8, title: "Horizonte Carmesí", cover: "https://picsum.photos/seed/c08/300/420", category: "Fantasía", rating: 4.3, views: 55200, pages: 36, author: "RedQuill", updated: "2026-06-14", badge: "" },
  { id: 9, title: "Primera Vez", cover: "https://picsum.photos/seed/c09/300/420", category: "GL", rating: 4.7, views: 167800, pages: 28, author: "NightInk", updated: "2026-06-13", badge: "new" },
  { id: 10, title: "El Alfa y el Omega", cover: "https://picsum.photos/seed/c10/300/420", category: "BL", rating: 4.8, views: 289000, pages: 70, author: "SilverPen", updated: "2026-06-12", badge: "" },
  { id: 11, title: "Chicas del Club", cover: "https://picsum.photos/seed/c11/300/420", category: "GL", rating: 4.5, views: 112400, pages: 42, author: "PinkCanvas", updated: "2026-06-11", badge: "" },
  { id: 12, title: "Dualidad", cover: "https://picsum.photos/seed/c12/300/420", category: "LGBTQ+", rating: 4.6, views: 93600, pages: 56, author: "DualArt", updated: "2026-06-10", badge: "new" },
];

const CATEGORIES = ["Todos", "BL", "GL", "LGBTQ+", "Romance", "Fantasía"];

const READER_SEEDS = ["r01","r02","r03","r04","r05","r06","r07","r08","r09","r10"];

// ── Auth helpers ───────────────────────────────────────────────────────────
function checkAgeGate() {
  if (localStorage.getItem('cv_tc') !== 'true') {
    window.location.replace('index.html');
    return false;
  }
  return true;
}

function requireAuth() {
  if (!checkAgeGate()) return false;
  if (!isLoggedIn()) {
    window.location.replace('login.html');
    return false;
  }
  return true;
}

function isLoggedIn() {
  return !!localStorage.getItem('cv_user');
}

function getUser() {
  try { return JSON.parse(localStorage.getItem('cv_user')); }
  catch { return null; }
}

function logout() {
  localStorage.removeItem('cv_user');
  window.location.replace('login.html');
}

// ── Formatters ─────────────────────────────────────────────────────────────
function fmtNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

function fmtDate(d) {
  const date = new Date(d);
  return date.toLocaleDateString('es-CL', { day: 'numeric', month: 'short' });
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '&nbsp;' + rating.toFixed(1);
}

// ── Toast ──────────────────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const icon = type === 'success' ? '✓' : '✕';
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${icon}</span> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ── Navbar ─────────────────────────────────────────────────────────────────
function renderNavbar(activePage = '') {
  const user = getUser();
  const nav = document.getElementById('navbar');
  if (!nav) return;

  nav.innerHTML = `
    <nav class="navbar">
      <div class="navbar-inner">
        <a href="home.html" class="logo">🔞 ComicVault</a>
        <div class="nav-links">
          <a href="home.html" class="${activePage === 'home' ? 'active' : ''}">Inicio</a>
          <a href="home.html?cat=BL" class="${activePage === 'bl' ? 'active' : ''}">BL</a>
          <a href="home.html?cat=GL" class="${activePage === 'gl' ? 'active' : ''}">GL</a>
          <a href="home.html?cat=LGBTQ+" class="${activePage === 'lgbtq' ? 'active' : ''}">LGBTQ+</a>
        </div>
        <div class="search-bar">
          <span class="search-icon">🔍</span>
          <input type="text" placeholder="Buscar cómics..." id="searchInput" onkeydown="handleSearch(event)">
        </div>
        <div class="nav-user">
          ${user
            ? `<a href="upload.html" class="btn btn-purple btn-sm" style="padding:0.4rem 0.875rem;font-size:0.8rem">+ Subir</a>
               <span class="username" style="font-size:0.8rem;color:var(--muted)">@${user.username}</span>
               <button onclick="logout()" class="btn btn-secondary" style="padding:0.4rem 0.8rem;font-size:0.78rem">Salir</button>`
            : `<a href="login.html" class="btn btn-secondary" style="padding:0.4rem 0.875rem;font-size:0.8rem">Ingresar</a>
               <a href="login.html" class="btn btn-primary" style="padding:0.4rem 0.875rem;font-size:0.8rem">Registrarse</a>`
          }
        </div>
      </div>
    </nav>`;
}

function handleSearch(e) {
  if (e.key === 'Enter') {
    const q = document.getElementById('searchInput').value.trim();
    if (q) window.location.href = `home.html?q=${encodeURIComponent(q)}`;
  }
}

// ── Comic Card ─────────────────────────────────────────────────────────────
function comicCard(c) {
  const badge = c.badge === 'new'
    ? `<span class="badge-new">Nuevo</span>`
    : c.badge === 'hot'
    ? `<span class="badge-hot">🔥 Top</span>`
    : '';
  return `
    <a class="comic-card" href="reader.html?id=${c.id}">
      <div class="comic-cover">
        <img src="${c.cover}" alt="${c.title}" loading="lazy">
        ${badge}
        <div class="cover-overlay"><span class="overlay-read">Leer ahora</span></div>
      </div>
      <div class="comic-info">
        <div class="comic-category">${c.category}</div>
        <div class="comic-title">${c.title}</div>
        <div class="comic-meta">
          <span class="stars">${stars(c.rating)}</span>
          <span>👁 ${fmtNum(c.views)}</span>
        </div>
      </div>
    </a>`;
}

// ── Query params ───────────────────────────────────────────────────────────
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}
