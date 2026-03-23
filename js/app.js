import { restaurants, categories, areas } from './data.js';
import { t } from './i18n.js';

// ===== State =====
let state = {
  category: 'all',
  area: 'all',
  search: ''
};

// ===== Category SVG Icons =====
const catIcons = {
  coffee: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
  cantonese: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  oldlocal: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  fusion: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  western: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  cocktail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/></svg>`,
  vibe: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
};

// ===== All restaurants =====
function getAllRestaurants() {
  return Object.values(restaurants).flat();
}

function getFiltered() {
  let list = getAllRestaurants();
  if (state.category !== 'all') list = list.filter(r => r.category === state.category);
  if (state.area !== 'all') list = list.filter(r => r.area === state.area);
  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    list = list.filter(r =>
      r.name.toLowerCase().includes(q) ||
      (r.nameCn || '').toLowerCase().includes(q) ||
      (r.intro || '').toLowerCase().includes(q) ||
      (r.address || '').toLowerCase().includes(q)
    );
  }
  return list;
}

// ===== SubType tag config =====
const subTypeTags = {
  specialty: { label: 'Specialty', cls: 'tag-subtype' },
  chain: { label: 'Chain', cls: 'tag-chain' },
  brunch: { label: 'Brunch', cls: 'tag-subtype' },
  guangfu: { label: 'Guangfu', cls: 'tag-guangfu' },
  chaoshan_local: { label: 'Chaoshan', cls: 'tag-chaoshan' },
  hakka: { label: 'Hakka', cls: 'tag-hakka' },
  roast: { label: 'Roast Meats', cls: 'tag-roast' },
  sweets: { label: 'Sweet Soups & Herbal Tea', cls: 'tag-sweets' },
  street: { label: 'Street Snacks', cls: 'tag-street' },
  chaoshan_cantonese: { label: 'Chaoshan Cuisine', cls: 'tag-chaoshan' },
  seafood: { label: 'Night Stall & Seafood', cls: 'tag-seafood' },
  bbq: { label: 'BBQ & Late-Night', cls: 'tag-bbq' },
  italian: { label: 'Italian', cls: 'tag-italian' },
  spanish: { label: 'Spanish', cls: 'tag-spanish' },
  french: { label: 'French', cls: 'tag-french' },
  sea: { label: 'Southeast Asian', cls: 'tag-sea' },
  other: { label: 'Other', cls: 'tag-other-cuisine' },
  'western-fusion': { label: 'Western Fusion', cls: 'tag-western-fusion' },
  korean: { label: 'Korean Fusion', cls: 'tag-korean' },
  'chinese-fusion': { label: 'Creative Chinese', cls: 'tag-chinese-fusion' },
  'local-innovation': { label: 'Local Innovation', cls: 'tag-local-inno' },
  speakeasy: { label: 'Speakeasy', cls: 'tag-speakeasy' },
  molecular: { label: 'Molecular', cls: 'tag-molecular' },
  whisky: { label: 'Whisky / Peat', cls: 'tag-whisky' },
  boutique: { label: 'Boutique', cls: 'tag-boutique' },
  gastropub: { label: 'Gastropub', cls: 'tag-gastropub' },
  hotel: { label: 'Hotel Bar', cls: 'tag-hotel' },
  jazz: { label: 'Jazz / Live', cls: 'tag-jazz' },
  techno: { label: 'Techno / Underground', cls: 'tag-nightclub' },
  kpop: { label: 'K-Pop', cls: 'tag-kpop' },
  hiphop: { label: 'Hip-Hop / R&B', cls: 'tag-kpop' },
  folk: { label: 'Folk / Chill', cls: 'tag-folk' }
};

const districtNames = { luohu: 'Luohu', futian: 'Futian', nanshan: 'Nanshan', baoan: "Bao'an", longhua: 'Longhua' };

function buildSubtags(r) {
  const tags = [];
  if (r.subType && subTypeTags[r.subType]) {
    tags.push(subTypeTags[r.subType]);
  }
  if (r.chain === 'single') {
    tags.push({ label: 'Single Location', cls: 'tag-single' });
  }
  return tags;
}

// ===== Category Chips =====
function renderCategoryChips() {
  const cats = [
    { id: 'all', name: 'All' },
    ...Object.entries(categories).map(([id, c]) => ({ id, name: c.name }))
  ];
  const html = cats.map(c => {
    const icon = c.id !== 'all' ? catIcons[c.id] || '' : '';
    const count = c.id === 'all'
      ? getAllRestaurants().filter(r => r.status !== 'closed').length
      : (restaurants[c.id] || []).filter(r => r.status !== 'closed').length;
    return `<button class="filter-chip ${state.category === c.id ? 'active' : ''}" data-category="${c.id}">${icon ? `<span style="opacity:0.7">${icon}</span>` : ''}${c.name} <span class="count">${count}</span></button>`;
  }).join('');
  document.getElementById('category-filters').innerHTML = html;
  document.querySelectorAll('[data-category]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.category;
      renderCategoryChips();
      renderAreaChips();
      renderCatHeader();
      renderRestaurants();
    });
  });
}

// ===== District Chips =====
function renderAreaChips() {
  const allAreas = [
    { id: 'all', name: 'All Districts' },
    ...Object.entries(areas).map(([id, a]) => ({ id, name: a.name }))
  ];
  const filtered = getAllRestaurants().filter(r => state.category === 'all' || r.category === state.category);
  const counts = {};
  allAreas.forEach(a => counts[a.id] = 0);
  filtered.forEach(r => counts[r.area] = (counts[r.area] || 0) + 1);
  const html = allAreas.map(a => {
    const count = a.id === 'all' ? filtered.filter(r => r.status !== 'closed').length : (counts[a.id] || 0);
    return `<button class="filter-chip ${state.area === a.id ? 'active' : ''}" data-area="${a.id}">${a.name} <span class="count">${count}</span></button>`;
  }).join('');
  document.getElementById('area-filters').innerHTML = html;
  document.querySelectorAll('[data-area]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.area = btn.dataset.area;
      renderAreaChips();
            renderRestaurants();
    });
  });
}

// ===== Category Header =====
function renderCatHeader() {
  const el = document.getElementById('cat-header');
  if (state.category === 'all') { el.innerHTML = ''; return; }
  const icon = catIcons[state.category] || '';
  const introKey = state.category + 'Intro';
  el.innerHTML = `<div class="cat-header"><div class="cat-header-name">${icon ? `<span style="opacity:0.5;margin-right:8px">${icon}</span>` : ''}${categories[state.category]?.name}</div><p class="cat-header-intro">${t(introKey)}</p></div>`;
}

// ===== Restaurant Card =====
function renderRestaurantCard(r) {
  const closed = r.status === 'closed';
  const subtags = buildSubtags(r);
  const subtagsHtml = subtags.map(t => `<span class="tag ${t.cls}">${t.label}</span>`).join('');

  return `
    <div class="restaurant-card ${closed ? 'closed' : ''}" ${closed ? '' : `onclick="window.open('${r.dianping}', '_blank')"`}>
      ${closed ? `<div class="closed-badge">Permanently Closed</div>` : ''}
      <div class="card-body">
        <div class="card-top-row">
          <span class="card-cat-label">${categories[r.category]?.name || r.category}</span>
          <span class="card-district-label">${districtNames[r.area] || r.area}</span>
        </div>
        <div class="card-name">${r.name}</div>
        <div class="card-meta">
          ${r.avgCost ? `<span class="card-price">¥${r.avgCost}/person</span>` : ''}
        </div>
        <div class="card-address">${r.address}</div>
        ${r.intro ? `<div class="card-intro">${r.intro}</div>` : ''}
        <div class="card-footer">
          <div class="card-subtags">${subtagsHtml}</div>
          <span class="card-dzdp">DZDP ↗</span>
        </div>
      </div>
    </div>`;
}

// ===== Render =====
function renderRestaurants() {
  const list = getFiltered();
  const el = document.getElementById('restaurants-list');
  if (!list.length) {
    el.innerHTML = `<div class="empty-state"><h3>${t('noResults')}</h3><p>${t('tryDifferent')}</p></div>`;
    return;
  }
  el.innerHTML = `<div class="restaurant-grid">${list.map(renderRestaurantCard).join('')}</div>`;
}

// ===== Search =====
function initSearch() {
  let timer;
  const input = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.search = input.value;
      renderAreaChips();
            renderRestaurants();
    }, 200);
    clearBtn.classList.toggle('visible', input.value.length > 0);
  });
  clearBtn.addEventListener('click', () => {
    input.value = state.search = '';
    clearBtn.classList.remove('visible');
    renderAreaChips();
        renderRestaurants();
  });
}

// ===== Hero Stats =====
function updateStats() {
  const total = getAllRestaurants().filter(r => r.status !== 'closed').length;
  document.getElementById('stat-places').textContent = total;
  document.getElementById('stat-cats').textContent = Object.keys(categories).length;
}

// ===== Init =====
function init() {
  document.getElementById('search-input').placeholder = t('searchPlaceholder');
  document.getElementById('hero-intro').textContent = t('intro');
  document.getElementById('footer-disclaimer').textContent = t('disclaimer');
  updateStats();
  initSearch();
  renderCategoryChips();
  renderAreaChips();
  renderCatHeader();
    renderRestaurants();
}

document.addEventListener('DOMContentLoaded', init);
