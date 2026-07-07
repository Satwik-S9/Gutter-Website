// Export generators are loaded as regular scripts and registered on window.GutterExports

// ── Palettes (role-named so light/dark invert correctly) ──────────────
const PALETTES = {
  dark: {
    bg_dark:'#14160b', bg:'#1c2010', bg_alt:'#242914', bg_hi:'#30381c',
    comment:'#7c7a50', fg:'#d8d0aa', fg_dim:'#b0a880',
    black:'#1c2010', red:'#c94535', green:'#6aaa00', yellow:'#859900',
    blue:'#3d6db5', magenta:'#8855b5', cyan:'#1f9977', white:'#c4bc94',
    br_black:'#565640', br_red:'#e86050', br_green:'#99cc22', br_yellow:'#c8a820',
    br_blue:'#5a8fd4', br_magenta:'#c080dd', br_cyan:'#33bbaa', br_white:'#f0ead8',
    cursor_fg:'#14160b', sel_bg:'#30381c', sel_fg:'#f0ead8', url:'#33bbaa',
    diff_add:'#1a2a0a', diff_del:'#2a100a', diff_chg:'#1e1e08', diff_txt:'#2a2810',
    diag_err:'#2a1412', diag_warn:'#1e1c08', diag_info:'#101828', diag_hint:'#0e1e1a',
  },
  light: {
    bg_dark:'#faf6e8', bg:'#f1ead2', bg_alt:'#e8dfc0', bg_hi:'#dccf9f',
    comment:'#8f8a5e', fg:'#33331f', fg_dim:'#5a583e',
    black:'#33331f', red:'#b53a22', green:'#506414', yellow:'#859900',
    blue:'#2f5fa8', magenta:'#7a3fa8', cyan:'#178a6a', white:'#cabf95',
    br_black:'#6b6850', br_red:'#c2421a', br_green:'#5b7322', br_yellow:'#9c7008',
    br_blue:'#3463b0', br_magenta:'#8a48b8', br_cyan:'#1a9478', br_white:'#fbf8ee',
    cursor_fg:'#faf6e8', sel_bg:'#dccf9f', sel_fg:'#33331f', url:'#178a6a',
    diff_add:'#d8ebbe', diff_del:'#f3d6ce', diff_chg:'#ece2bc', diff_txt:'#e6dcae',
    diag_err:'#f3dcd6', diag_warn:'#ece0bc', diag_info:'#d8e0f0', diag_hint:'#d4ece2',
  }
};
let MODE = 'dark';
const P = () => PALETTES[MODE];

// ── Structured view (swatches, tables) derived from active palette ────
function buildColors(p) {
  return {
    normal: [
      { name:"black",   hex:p.black,   ansi:0 },
      { name:"red",     hex:p.red,     ansi:1 },
      { name:"green",   hex:p.green,   ansi:2 },
      { name:"yellow",  hex:p.yellow,  ansi:3, anchor:true },
      { name:"blue",    hex:p.blue,    ansi:4 },
      { name:"magenta", hex:p.magenta, ansi:5 },
      { name:"cyan",    hex:p.cyan,    ansi:6 },
      { name:"white",   hex:p.white,   ansi:7 },
    ],
    bright: [
      { name:"br_black",   hex:p.br_black,   ansi:8 },
      { name:"br_red",     hex:p.br_red,     ansi:9 },
      { name:"br_green",   hex:p.br_green,   ansi:10 },
      { name:"br_yellow",  hex:p.br_yellow,  ansi:11 },
      { name:"br_blue",    hex:p.br_blue,    ansi:12 },
      { name:"br_magenta", hex:p.br_magenta, ansi:13 },
      { name:"br_cyan",    hex:p.br_cyan,    ansi:14 },
      { name:"br_white",   hex:p.br_white,   ansi:15 },
    ],
    base: [
      { name:"bg_dark", hex:p.bg_dark },
      { name:"bg",      hex:p.bg },
      { name:"bg_alt",  hex:p.bg_alt },
      { name:"bg_hi",   hex:p.bg_hi },
      { name:"comment", hex:p.comment },
    ]
  };
}
let COLORS = buildColors(P());

// ── Contrast helpers ─────────────────────────────────────────────────
function hexToRgb(h){ const r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16); return [r,g,b]; }
function luminance([r,g,b]){ const f=v=>{v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);}; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b); }
function textColor(hex){ return luminance(hexToRgb(hex)) > 0.45 ? '#14160b' : '#f0ead8'; }

function mkSwatch(c) {
  const div = document.createElement('div');
  div.className = 'swatch';
  div.title = `Click to copy ${c.hex}`;
  const ansiHtml = (c.ansi !== undefined)
    ? `<span class="ansi-num">${c.ansi}</span>` : '';
  const starHtml = c.anchor ? '<div class="anchor-star">★</div>' : '';
  div.innerHTML = `
    <div class="color-block" style="background:${c.hex}">${starHtml}</div>
    <div class="color-info">
      <div class="color-name">${ansiHtml}${c.name}</div>
      <div class="color-hex">${c.hex}</div>
    </div>
    <div class="copied-badge">✓ copied</div>`;
  div.querySelector('.color-block').style.color = textColor(c.hex);
  div.addEventListener('click', () => {
    navigator.clipboard.writeText(c.hex).catch(()=>{});
    div.classList.add('show-copied');
    setTimeout(() => div.classList.remove('show-copied'), 1300);
  });
  return div;
}

function renderSwatches() {
  const n = document.getElementById('normalPalette');
  const b = document.getElementById('brightPalette');
  const t = document.getElementById('basePalette');
  n.innerHTML = ''; b.innerHTML = ''; t.innerHTML = '';
  n.append(...COLORS.normal.map(mkSwatch));
  b.append(...COLORS.bright.map(mkSwatch));
  t.append(...COLORS.base.map(mkSwatch));
}

// ── EXPORTS ─────────────────────────────────────────────────────────
// Each generator lives in its own file under assets/exports/
const EXPORTS = {
  vscode:    () => GutterExports.vscode(MODE),
  hex:       () => GutterExports.hex(COLORS, MODE),
  vim:       () => GutterExports.vim(P(), COLORS, MODE),
  kitty:     () => GutterExports.kitty(P(), COLORS, MODE),
  wezterm:   () => GutterExports.wezterm(P(), COLORS, MODE),
  wt:        () => GutterExports.wt(P(), COLORS, MODE),
  alacritty: () => GutterExports.alacritty(P(), COLORS, MODE),
  nvim:      () => GutterExports.nvim(P(), COLORS, MODE),
  lualine:   () => GutterExports.lualine(P(), COLORS, MODE),
  ddg:       () => GutterExports.ddg(P(), MODE),
  iterm:     () => GutterExports.iterm(P(), COLORS, MODE, hexToRgb),
};

// ── Tab + copy logic ─────────────────────────────────────────────────
let activeTab = 'hex';
function showTab(id) {
  activeTab = id;
  const labelMap = {
    hex:'Hex', vscode:'VS Code', ddg:'DuckDuckGo', nvim:'Neovim', lualine:'Lualine', vim:'Vim',
    kitty:'Kitty', wezterm:'WezTerm', wt:'Win', alacritty:'Alacritty', iterm:'iTerm2'
  };
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.includes(labelMap[id] || id));
  });
  document.getElementById('exportContent').textContent = EXPORTS[id]();
  const sel = document.getElementById('tabSelect');
  if (sel) sel.value = id;
}

function copyExport() {
  const txt = EXPORTS[activeTab]();
  navigator.clipboard.writeText(txt).catch(()=>{});
  const btn = document.getElementById('copyBtn');
  const old = btn.textContent;
  btn.textContent = '✓ COPIED';
  setTimeout(() => btn.textContent = old, 1500);
}

// ── Light / dark toggle ──────────────────────────────────────────────
function applyMode(m) {
  MODE = m;
  document.body.classList.toggle('light', MODE === 'light');
  const badge = document.getElementById('anchorBadge');
  if (badge) badge.textContent = (MODE === 'light' ? 'LIGHT' : 'DARK') + ' · #859900 anchor';
  const tbtn = document.getElementById('modeToggle');
  if (tbtn) tbtn.setAttribute('aria-checked', MODE === 'light' ? 'true' : 'false');
}

function toggleMode() {
  applyMode(MODE === 'dark' ? 'light' : 'dark');
  localStorage.setItem('gutter-mode', MODE);
  COLORS = buildColors(P());
  renderSwatches();
  showTab(activeTab);
}

// ── Init ─────────────────────────────────────────────────────────────
// Expose functions called by inline onclick handlers in index.html
window.showTab    = showTab;
window.copyExport = copyExport;
window.toggleMode = toggleMode;

// Restore persisted mode before first render
const _saved = localStorage.getItem('gutter-mode');
if (_saved === 'light') applyMode('light');
document.documentElement.classList.remove('light-pre');

renderSwatches();
showTab('hex');
