// Biblioteca visual con el framework de Interfaz Digital (ix-saas-shell, ix-dash, ix-theme…).
// Las hojas y ix-theme.js se cargan de framework.interfaz.digital: si el framework mejora, control mejora.
export const FW = 'https://framework.interfaz.digital';
const FW_V = '1.21.1';

const I = {
  proyectos: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  grafo: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="9" cy="18" r="2.5"/><path d="M8.2 7 15.7 7.8M7 8.3l1.5 7.3M16.4 10 10.8 16.4"/>',
  pendientes: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
  bitacora: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  principal: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
  conectar: '<path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0V7Z"/><path d="M12 16v5"/>',
  doc: '<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4"/>',
  auto: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z"/>',
  linea: '<path d="M3 12h18"/><circle cx="7" cy="12" r="2.2"/><circle cx="14" cy="12" r="3.2"/><circle cx="19.5" cy="12" r="1.5"/>',
  datos: '<path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v3h16v-3"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  play: '<path d="M8 5.5v13l10-6.5z"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

const escS = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function renderBiblioteca(data, nonce) {
  const marca = data.marca || { principal: 'pure', producto: 'control' };
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const css = ['ix-saas-shell', 'ix-theme', 'ix-motion', 'ix-data', 'ix-dash'].map(f => `<link rel="stylesheet" href="${FW}/assets/${f}.css?v=${FW_V}">`).join('');
  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f4f2ec">
<title>${escS(marca.producto)} · ${escS(marca.principal)}</title>${css}
<style>
:root{--ix-accent:#4e66ff;--c-der:#e0782f;--c-sub:#8b5cf6;--c-tag:#1f9d61}
.c-wrap{padding:6px 0 calc(var(--ix-content-bottom,40px) + 24px)}
.c-mnav{display:none;margin:0 0 12px;overflow-x:auto;max-width:100%}.c-mnav .ix-seg{flex-wrap:nowrap}.c-mnav button{white-space:nowrap}
.ix-side-nav button{width:100%}.ix-side-nav .c-pj span:first-of-type{flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ix-side-label{font-size:11px;font-weight:780;letter-spacing:.08em;color:var(--ix-muted);padding:6px 12px 2px;text-transform:uppercase}
.ix-seg button{cursor:pointer}.ix-seg button.is-active{background:var(--ix-accent);color:#fff}
.c-k{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 12px;border:1px solid var(--ix-line);border-radius:999px;background:var(--ix-surface,#fff);color:var(--ix-muted);font:inherit;font-size:13px;cursor:pointer}
.c-k svg{width:16px;height:16px}.c-k kbd{font:inherit;font-size:11px;border:1px solid var(--ix-line);border-radius:6px;padding:1px 5px}
.c-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.c-chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--ix-line);border-radius:999px;padding:5px 11px;background:var(--ix-surface,#fff);color:var(--ix-ink);font:inherit;font-size:12.5px;font-weight:650;cursor:pointer;text-align:left}
.c-chip i{width:8px;height:8px;border-radius:50%;background:var(--c,var(--ix-accent));flex:none}
.c-grid{display:grid;grid-template-columns:minmax(240px,320px) minmax(0,1fr);gap:12px;margin-top:12px;align-items:start}
.c-col{display:flex;flex-direction:column;gap:12px;min-width:0}
.ix-card h3{margin:0 0 10px;font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--ix-muted)}
.c-toc a{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:9px;color:var(--ix-ink);text-decoration:none;font-size:14px;cursor:pointer}
.c-toc a span{flex:1}.c-toc a:hover{background:color-mix(in srgb,var(--ix-accent) 9%,transparent)}.c-toc a.sub{padding-left:22px;color:var(--ix-muted);font-size:13px}
.c-toc small{color:var(--ix-muted);font-variant-numeric:tabular-nums}.c-toc button{border:0;background:none;color:var(--ix-muted);padding:2px;cursor:pointer;display:flex}.c-toc button svg{width:15px;height:15px}.c-toc button:hover{color:var(--ix-accent)}
.c-md{font-size:15px;line-height:1.62;min-width:0}.c-md h1{font-size:22px;margin:0 0 6px}.c-md h2{font-size:18px;margin:26px 0 8px;padding-top:14px;border-top:1px solid var(--ix-line)}.c-md h3{font-size:15px;margin:18px 0 6px;color:var(--ix-accent)}
.c-md code{background:color-mix(in srgb,var(--ix-accent) 9%,transparent);padding:1px 6px;border-radius:6px}.c-md li{margin:3px 0}
.c-wl{color:var(--ix-accent);font-weight:650;text-decoration:none;border-bottom:1px dashed color-mix(in srgb,var(--ix-accent) 50%,transparent);cursor:pointer}.c-wl.roto{color:var(--c-der)}
.c-flash{animation:cflash 1.6s ease}@keyframes cflash{from{background:color-mix(in srgb,var(--ix-accent) 22%,transparent)}to{background:transparent}}
.c-list{list-style:none;margin:0;padding:0}.c-list li{padding:9px 2px;border-bottom:1px solid var(--ix-line);font-size:13.5px}.c-list li:last-child{border:0}.c-list .q{display:block;color:var(--ix-muted);font-size:12.5px;margin-top:3px}
.c-tl{list-style:none;margin:0;padding:0}.c-tl li{display:grid;grid-template-columns:70px 110px minmax(0,1fr);gap:12px;padding:10px 4px;border-bottom:1px solid var(--ix-line);font-size:14px;align-items:baseline}
.c-tl time{color:var(--ix-muted);font-size:12.5px;font-variant-numeric:tabular-nums}.c-tl b{font-weight:700}
.c-day{margin-top:12px}.c-day header{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:6px}.c-day h2{margin:0;font-size:17px}
.c-pend{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:start;padding:11px 4px;border-bottom:1px solid var(--ix-line);font-size:14px}
.c-pend .bx{width:18px;height:18px;border:1.8px solid var(--ix-line);border-radius:6px;margin-top:2px}.c-pend.hecho .bx{background:var(--c-tag);border-color:var(--c-tag)}.c-pend.hecho .tx{text-decoration:line-through;color:var(--ix-muted)}
.c-pend .meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px}.c-tag{font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,var(--c,var(--ix-accent)) 13%,transparent);color:var(--c,var(--ix-accent));border:0;font-family:inherit;cursor:pointer}
.c-tag.venc{--c:#d64545}
.c-copy{display:flex;gap:8px;margin:6px 0 12px}.c-copy code{flex:1;min-width:0;padding:10px 12px;border:1px solid var(--ix-line);border-radius:var(--ix-control-radius);background:var(--ix-bg);overflow:auto;white-space:nowrap;font-size:12.5px}
.c-note{color:var(--ix-muted);font-size:13px;margin:0 0 6px}
.c-graph{position:relative;height:calc(100svh - var(--ix-content-top,96px) - var(--ix-content-bottom,60px) - 120px);min-height:480px;padding:0;overflow:hidden}
.c-mini{position:relative;height:250px;padding:0;overflow:hidden}
canvas.c-cv{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
.c-gbar{position:absolute;top:12px;left:12px;z-index:2;display:flex;flex-direction:column;gap:7px;padding:12px;border:1px solid var(--ix-line);border-radius:14px;background:color-mix(in srgb,var(--ix-surface,#fff) 88%,transparent);backdrop-filter:blur(10px);font-size:12.5px;width:236px}
.c-gbar label{display:flex;gap:8px;align-items:center;cursor:pointer}.c-gbar input[type=checkbox]{width:auto;margin:0;accent-color:var(--ix-accent)}
.c-ley{display:flex;align-items:center;gap:8px;color:var(--ix-muted)}.c-ley i{display:inline-block;width:22px;border-top:2px solid}
.c-time{position:absolute;left:12px;right:12px;bottom:12px;z-index:2;display:flex;align-items:center;gap:10px;padding:8px 12px;border:1px solid var(--ix-line);border-radius:14px;background:color-mix(in srgb,var(--ix-surface,#fff) 88%,transparent);backdrop-filter:blur(10px);font-size:12.5px}
.c-time input{flex:1;accent-color:var(--ix-accent)}.c-time button{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;border:0;background:var(--ix-accent);color:#fff;cursor:pointer}.c-time button svg{width:14px;height:14px;fill:#fff;stroke:none}
.c-time span{min-width:92px;text-align:right;color:var(--ix-muted);font-variant-numeric:tabular-nums}
.c-tip{position:absolute;pointer-events:none;z-index:3;display:none;max-width:280px;padding:8px 10px;border:1px solid var(--ix-line);border-radius:10px;background:var(--ix-surface,#fff);font-size:12.5px;box-shadow:var(--ix-shadow)}
.c-mobile-pj{display:none;margin-top:10px}.c-select{height:42px;padding:0 12px;border:1px solid var(--ix-line);border-radius:var(--ix-control-radius);background:var(--ix-surface,#fff);color:var(--ix-ink);font:inherit;min-width:170px}
.c-check{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 12px;border:1px solid var(--ix-line);border-radius:var(--ix-control-radius);background:var(--ix-surface,#fff);font-size:13.5px;cursor:pointer}.c-check input{accent-color:#d64545}
.c-user{font-size:12.5px;color:var(--ix-muted);max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.c-empty{padding:30px 10px;text-align:center;color:var(--ix-muted)}
.c-ov{position:fixed;inset:0;z-index:50;display:none;align-items:flex-start;justify-content:center;padding:12vh 16px 16px;background:rgba(10,12,11,.32);backdrop-filter:blur(6px)}
.c-ov .ix-card{border-radius:20px;background:var(--ix-surface,#fff)}.c-ov.on{display:flex}.c-pal{width:min(640px,100%);max-height:70vh;display:flex;flex-direction:column;padding:0;overflow:hidden}
.c-pal input{border:0;border-bottom:1px solid var(--ix-line);padding:18px 20px;font:inherit;font-size:17px;background:transparent;color:var(--ix-ink);outline:none}
.c-res{overflow:auto;padding:6px}.c-res button{display:block;width:100%;text-align:left;border:0;background:none;color:var(--ix-ink);font:inherit;padding:10px 12px;border-radius:10px;cursor:pointer}
.c-res button.on,.c-res button:hover{background:color-mix(in srgb,var(--ix-accent) 11%,transparent)}.c-res b{font-size:14px}.c-res small{display:block;color:var(--ix-muted);font-size:12px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.c-res em{font-style:normal;font-size:11px;font-weight:780;letter-spacing:.06em;color:var(--ix-accent);text-transform:uppercase;margin-right:8px}
.c-hist{width:min(820px,100%);max-height:78vh;overflow:auto;padding:20px 22px}.c-hist .c-list li{cursor:pointer}.c-hist pre{white-space:pre-wrap;font:inherit;font-size:14px;background:var(--ix-bg);padding:14px;border-radius:12px;margin:10px 0 0}
.c-auto{margin-top:12px}.c-auto header{display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between}
.c-auto h2{margin:0;font-size:19px}.c-auto .idea{margin:8px 0 14px;color:var(--ix-ink);font-size:14.5px;line-height:1.55}
.c-st{font-size:11.5px;font-weight:780;letter-spacing:.04em;text-transform:uppercase;padding:3px 9px;border-radius:999px;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c)}
.c-flow{display:flex;align-items:stretch;gap:0;overflow-x:auto;padding:4px 0 10px;margin:0 0 6px}
.c-step{flex:none;min-width:130px;max-width:210px;padding:10px 12px;border:1px solid var(--ix-line);border-radius:14px;background:var(--ix-bg);font-size:13px;line-height:1.35}
.c-step small{display:block;font-size:10.5px;font-weight:780;letter-spacing:.06em;text-transform:uppercase;color:var(--ix-muted);margin-bottom:3px}
.c-step.trig{border-color:var(--ix-accent);background:color-mix(in srgb,var(--ix-accent) 8%,var(--ix-surface,#fff))}
.c-arrow{flex:none;align-self:center;width:26px;height:2px;background:var(--ix-line);position:relative}.c-arrow:after{content:'';position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:7px solid var(--ix-line);border-right:0}
.c-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:6px}
.c-cols > div{padding:12px 14px;border:1px solid var(--ix-line);border-radius:14px;min-width:0}.c-cols h4{margin:0 0 8px;font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--ix-muted)}
.c-meta{margin:0 0 10px;font-size:13.5px}.c-meta .top{display:flex;justify-content:space-between;gap:8px}.c-meta b{font-variant-numeric:tabular-nums}
.c-bar{height:8px;border-radius:99px;background:var(--ix-line);overflow:hidden;margin-top:5px}.c-bar i{display:block;height:100%;border-radius:99px;background:var(--c,var(--ix-accent))}
.c-falta li{margin:0 0 6px;font-size:13.5px}.c-runs{display:flex;gap:3px;align-items:flex-end;height:26px;margin-top:8px}.c-runs i{flex:1;max-width:14px;border-radius:3px;background:var(--c)}
@media(max-width:980px){.c-cols{grid-template-columns:1fr}}
.c-neb{position:relative;height:calc(100svh - var(--ix-content-top,96px) - var(--ix-content-bottom,60px) - 120px);min-height:520px;padding:0;overflow:hidden;background:radial-gradient(120% 90% at 50% 40%,#141a3a 0%,#0a0d1f 45%,#04050c 100%);border-color:#1c2246}
.c-neb canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}.c-neb .c-tip{background:rgba(12,15,35,.92);color:#e8ebff;border-color:#2a3266}.c-neb .c-tip .c-note{color:#aab2e6}
.c-nbar{position:absolute;top:12px;left:12px;z-index:2;display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid rgba(140,150,255,.22);border-radius:14px;background:rgba(10,13,32,.62);backdrop-filter:blur(10px);color:#dfe3ff;font-size:12.5px;max-width:250px}
.c-nbar label{display:flex;gap:8px;align-items:center;cursor:pointer}.c-nbar input{accent-color:#8b9bff}.c-nbar .c-note{color:#9aa3d8;margin:0}
.c-nleg{position:absolute;right:12px;bottom:12px;z-index:2;display:flex;flex-wrap:wrap;gap:6px;max-width:60%;justify-content:flex-end}.c-nleg button{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(140,150,255,.25);background:rgba(10,13,32,.55);color:#dfe3ff;border-radius:99px;padding:4px 10px;font:inherit;font-size:12px;cursor:pointer}.c-nleg i{width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 10px var(--c)}
.ix-dash-side{overflow:auto}.ix-side-nav button{position:relative;min-width:0}.ix-side-nav .ix-count{margin-left:auto;flex:none}
@media(max-width:980px){.c-nleg{display:none}.c-nbar{flex-direction:row;flex-wrap:wrap;max-width:none;right:12px;padding:8px 10px}.c-nbar .c-note{display:none}}
.c-tlw{margin-top:12px;padding:0;overflow:hidden}.c-tls{overflow:auto;max-height:calc(100svh - var(--ix-content-top,96px) - 260px);min-height:360px}
.c-tlg{display:grid;position:relative}.c-tlg .h{position:sticky;top:0;z-index:3;background:var(--ix-surface,#fff);border-bottom:1px solid var(--ix-line);font-size:11px;color:var(--ix-muted);text-align:center;padding:8px 0 6px;white-space:nowrap}
.c-tlg .h.grp{font-weight:780;color:var(--ix-ink);text-align:left;padding-left:6px;border-left:1px solid var(--ix-line)}
.c-tlg .h.hoy{color:var(--ix-accent);font-weight:780}.c-tlg .lab{position:sticky;left:0;z-index:2;background:var(--ix-surface,#fff);border-right:1px solid var(--ix-line);border-bottom:1px solid var(--ix-line);padding:8px 12px;display:flex;flex-direction:column;justify-content:center;gap:4px;cursor:pointer}
.c-tlg .lab b{font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.c-tlg .lab .w{height:5px;border-radius:9px;background:var(--ix-line);overflow:hidden}.c-tlg .lab .w i{display:block;height:100%;background:var(--c)}
.c-tlg .lab small{font-size:11px;color:var(--ix-muted)}.c-tlg .corner{position:sticky;left:0;top:0;z-index:4;background:var(--ix-surface,#fff);border-right:1px solid var(--ix-line);border-bottom:1px solid var(--ix-line)}
.c-tlg .cel{border-bottom:1px solid var(--ix-line);display:flex;align-items:center;justify-content:center;position:relative}.c-tlg .cel.hoy{background:color-mix(in srgb,var(--ix-accent) 6%,transparent)}.c-tlg .cel.fin{background:color-mix(in srgb,var(--ix-line) 25%,transparent)}
.c-dot{border-radius:50%;background:var(--c);opacity:var(--o,1);cursor:pointer;border:0;padding:0;transition:transform .12s}.c-dot:hover{transform:scale(1.15)}.c-dot.sel{outline:3px solid var(--ix-ink);outline-offset:2px}
.c-due{position:absolute;top:4px;right:4px;width:9px;height:9px;transform:rotate(45deg);background:#d64545;border-radius:2px}.c-due.ok{background:#1f9d61}
.c-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:8px 0 14px}.c-form label{display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--ix-muted)}
.c-form input[type=date],.c-form input[type=text],.c-form input[type=email]{height:42px;padding:0 12px;border:1px solid var(--ix-line);border-radius:var(--ix-control-radius);background:var(--ix-surface,#fff);color:var(--ix-ink);font:inherit}
.c-pjs{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px}.c-pjs label{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border:1px solid var(--ix-line);border-radius:999px;font-size:13.5px;cursor:pointer}.c-pjs input{accent-color:var(--ix-accent)}
.c-res-box{margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--ix-bg);font-size:13.5px;white-space:pre-wrap}
@media(max-width:980px){.c-mnav{display:block}.c-grid{grid-template-columns:1fr}.c-mobile-pj{display:block}.c-tl li{grid-template-columns:1fr;gap:2px}.c-user,.c-k kbd{display:none}
  .c-gbar{width:auto;flex-direction:row;flex-wrap:wrap;padding:8px 10px}.c-gbar .c-ley,.c-gbar .c-note{display:none}.c-col-side{order:2}}
</style></head>
<body class="ix-shell" data-ix-surface="control">
<div class="ix-viewport" data-ix-viewport>
<header class="ix-topbar has-nav">
  <a class="ix-wordmark" href="/"><span class="ix-wordmark-main">${escS(marca.principal)}<b>.</b></span><span class="ix-wordmark-product">${escS(marca.producto)}</span></a>
  <div class="ix-nav-actions">
    <button class="c-k" type="button" data-k>${icon('buscar')}<span>Buscar</span><kbd>⌘K</kbd></button>
    <button class="ix-theme-toggle" type="button" data-ix-theme-toggle aria-pressed="false" aria-label="Cambiar tema"><svg viewBox="0 0 24 24" aria-hidden="true"><mask id="ctt"><rect width="24" height="24" fill="#fff"/><circle class="ix-tt-cut" cx="30" cy="0" r="7" fill="#000"/></mask><circle class="ix-tt-disc" cx="12" cy="12" r="5" fill="currentColor" mask="url(#ctt)"/><g class="ix-tt-rays" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"><path d="M12 1.8v2.1M12 20.1v2.1M1.8 12h2.1M20.1 12h2.1M4.8 4.8l1.5 1.5M17.7 17.7l1.5 1.5M4.8 19.2l1.5-1.5M17.7 6.3l1.5-1.5"/></g></svg></button>
    <span class="c-user" id="yo"></span><a class="ix-nav-login" href="/logout">Salir</a>
  </div>
</header>
<main class="ix-scroller" id="ix-main" data-ix-scroller tabindex="-1"><div class="ix-site c-wrap">
  <div class="ix-dash">
    <aside class="ix-dash-side" aria-label="Navegación"><nav class="ix-side-nav" id="side"></nav>
      <div class="ix-side-foot"><div class="ix-theme-set" role="group" aria-label="Tema"><button type="button" data-ix-theme-set="system">Sistema</button><button type="button" data-ix-theme-set="light">Claro</button><button type="button" data-ix-theme-set="dark">Oscuro</button></div></div>
    </aside>
    <section class="ix-dash-main"><div class="c-mnav" id="mnav"></div><div id="view"></div></section>
  </div>
</div></main>
</div>
<div class="c-ov" id="ovk"><div class="ix-card c-pal"><input id="kq" placeholder="Busca un proyecto, tema, etiqueta o texto…" autocomplete="off"><div class="c-res" id="kres"></div></div></div>
<div class="c-ov" id="ovh"><div class="ix-card c-hist" id="hist"></div></div>
<script src="${FW}/assets/ix-theme.js?v=${FW_V}"></script>
<script nonce="${nonce}">
const D=${json};
const ICON=${JSON.stringify(Object.fromEntries(Object.keys(I).map(k => [k, icon(k)])))};
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fecha=s=>s?new Date(s).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'}):'—';
const hora=s=>s?new Date(s).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}):'';
const corta=s=>s?new Date(s).toLocaleDateString('es-MX',{day:'numeric',month:'short'}):'—';
const diaLargo=d=>new Date(d+'T12:00:00').toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});
const ancla=r=>'t-'+encodeURIComponent(String(r).toLowerCase());
const hoy=new Date().toISOString().slice(0,10);
const ids=Object.keys(D.proyectos).sort((a,b)=>(D.proyectos[b].actualizado||'').localeCompare(D.proyectos[a].actualizado||''));
const nombre=id=>D.proyectos[id]?.nombre||id;
let S={vista:'proyecto',id:ids[0]||null,sec:'contexto',fp:'',fa:'',fr:'',fe:'',festado:'abiertos',fv:false,ir:null};
const VISTAS=[['proyecto','Proyectos','proyectos'],['linea','Línea de tiempo','linea'],['grafo','Grafo','grafo'],['pendientes','Pendientes','pendientes'],['automatizaciones','Automatizaciones','auto'],['bitacora','Bitácora','bitacora'],['principal','Contexto principal','principal'],['datos','Exportar e importar','datos'],['conectar','Conectar IA','conectar']];
const go=p=>{Object.assign(S,p);render()};

function render(){
  $('#yo').textContent=D.usuario?.email||'';
  $('#mnav').innerHTML='<div class="ix-seg is-light">'+VISTAS.map(([k,l])=>'<button type="button" data-v="'+k+'" class="'+(S.vista===k?'is-active':'')+'">'+l+'</button>').join('')+'</div>';
  const abiertos=D.pendientes.filter(p=>!p.hecho).length, venc=D.pendientes.filter(p=>!p.hecho&&p.vence&&p.vence<hoy).length;
  const deHoy=D.eventos.filter(e=>e.ts.slice(0,10)===hoy).length;
  const malas=D.autos.filter(a=>['error','atrasada','atencion'].includes(a.salud)).length;
  const badge={automatizaciones:malas?'<span class="ix-count" style="background:#d64545">'+malas+'</span>':D.autos.length?'<span class="ix-count">'+D.autos.length+'</span>':'',pendientes:venc?'<span class="ix-count" style="background:#d64545">'+venc+'</span>':abiertos?'<span class="ix-count">'+abiertos+'</span>':'',bitacora:deHoy?'<span class="ix-count">'+deHoy+'</span>':''};
  $('#side').innerHTML=VISTAS.map(([k,l,ic])=>'<button type="button" data-v="'+k+'"'+(S.vista===k?' aria-current="page"':'')+'>'+ICON[ic]+'<span>'+l+'</span>'+(badge[k]||'')+'</button>').join('')+
    '<span class="ix-side-sep" aria-hidden="true"></span><div class="ix-side-label">Proyectos</div>'+
    ids.map(id=>{const p=D.proyectos[id];return '<button type="button" class="c-pj" data-p="'+id+'"'+(S.vista==='proyecto'&&S.id===id?' aria-current="page"':'')+'>'+ICON.doc+'<span>'+esc(p.nombre)+'</span><span class="ix-count">'+p.indice.length+'</span></button>'}).join('');
  for(const g of GRAFOS)g.run=false;GRAFOS.length=0;
  ({proyecto:vProyecto,linea:vLinea,datos:vDatos,grafo:vGrafo,pendientes:vPendientes,automatizaciones:vAutos,bitacora:vBitacora,principal:vPrincipal,conectar:vConectar})[S.vista]($('#view'));
}
function head(t,sub,tools=''){return '<header class="ix-dash-head"><div><span class="ix-eyebrow">'+esc((D.marca.principal+' · '+D.marca.producto).toUpperCase())+'</span><h1>'+t+'</h1><p>'+sub+'</p></div><div class="ix-dash-tools">'+tools+'</div></header>'}
function kpi(label,valor,tono,extra=''){return '<article class="ix-card ix-kpi ix-lift" style="--ix-tone:'+tono+'"><p class="ix-kpi-label">'+label+'</p><div class="ix-kpi-value"><span>'+valor+'</span>'+extra+'</div></article>'}
function opts(lista,sel,todos){return '<option value="">'+todos+'</option>'+lista.map(([v,l])=>'<option value="'+esc(v)+'"'+(v===sel?' selected':'')+'>'+esc(l)+'</option>').join('')}
const ref=(p,t)=>'<button class="c-chip" data-p="'+p+'"'+(t?' data-t="'+esc(t)+'"':'')+'><i></i>'+esc(nombre(p))+(t?' › '+esc(t):'')+'</button>';

// ---------------------------------------------------------------- Proyecto
function vProyecto(v){
  const p=D.proyectos[S.id];
  if(!p){v.innerHTML=head('Sin proyectos','Crea el primero desde cualquier IA conectada.');return}
  const temas=p.indice.filter(t=>t.nivel===2).length, subs=p.indice.length-temas;
  const ev=D.eventos.filter(e=>e.id===S.id), sem=ev.filter(e=>Date.now()-new Date(e.ts)<7*864e5).length;
  const pend=D.pendientes.filter(x=>x.proyecto===S.id&&!x.hecho), venc=pend.filter(x=>x.vence&&x.vence<hoy).length;
  const hijos=ids.filter(i=>D.proyectos[i].deriva_de===S.id);
  const tags=D.etiquetas.filter(e=>e.donde.some(d=>d===S.id||d.startsWith(S.id+' ›')));
  const seg='<div class="ix-seg is-light" role="tablist">'+[['contexto','Contexto'],['pendientes','Pendientes'],['decisiones','Decisiones'],['changelog','Cambios']].map(([k,l])=>'<button type="button" data-s="'+k+'" class="'+(S.sec===k?'is-active':'')+'">'+l+'</button>').join('')+'</div>';
  const chips=(p.deriva_de?'<button class="c-chip" style="--c:var(--c-der)" data-p="'+p.deriva_de+'"><i></i>Deriva de '+esc(nombre(p.deriva_de))+'</button>':'')+
    hijos.map(h=>'<button class="c-chip" style="--c:var(--c-der)" data-p="'+h+'"><i></i>Rama: '+esc(nombre(h))+'</button>').join('')+
    (p.relacionados||[]).map(r=>'<button class="c-chip" data-p="'+r+'"><i></i>'+esc(nombre(r))+'</button>').join('')+
    tags.map(t=>'<button class="c-tag" style="--c:var(--c-tag)" data-tag="'+esc(t.tag)+'">#'+esc(t.tag)+'</button>').join('')+
    (p.acceso?'<button class="c-chip" style="--c:var(--c-sub)" data-share="'+S.id+'"><i></i>'+(p.acceso.length?'Visible para: '+esc(p.acceso.join(', ')):'Solo admin')+' · Compartir</button>':'')+
    D.autos.filter(a=>a.proyecto===S.id).map(a=>'<button class="c-chip" style="--c:var(--c-der)" data-v="automatizaciones"><i></i>⚡ '+esc(a.nombre)+'</button>').join('');
  const toc='<article class="ix-card c-toc"><h3>Índice</h3>'+(p.indice.map(t=>'<a class="'+(t.nivel===3?'sub':'')+'" data-t="'+esc(t.ruta)+'"><span>'+esc(t.titulo)+'</span><small>'+t.chars+'</small><button type="button" title="Historial" data-h="'+esc(t.ruta)+'">'+ICON.reloj+'</button></a>').join('')||'<p class="c-note">Sin temas todavía.</p>')+'</article>';
  const men='<article class="ix-card"><h3>Mencionado en</h3>'+(p.mencionado.length?'<ul class="c-list">'+p.mencionado.map(m=>'<li>'+ref(m.desde,m.tema)+(m.hacia?' <span class="c-note">→ '+esc(m.hacia)+'</span>':'')+'</li>').join('')+'</ul>':'<p class="c-note">Nadie enlaza aquí todavía. Usa [['+S.id+'#Tema]] en otro proyecto.</p>')+'</article>';
  const sin=p.sinEnlazar.length?'<article class="ix-card"><h3>Menciones sin enlazar</h3><ul class="c-list">'+p.sinEnlazar.map(m=>'<li>'+ref(m.proyecto,m.tema)+'<span class="q">…'+esc(m.texto)+'…</span></li>').join('')+'</ul></article>':'';
  const mini='<article class="ix-card c-mini"><canvas class="c-cv" id="cvm"></canvas><div class="c-tip" id="tipm"></div></article>';
  v.innerHTML=head(esc(p.nombre),esc(p.resumen)+' · <span class="ix-delta">'+p.estado+'</span>',seg)+selProyecto()+(chips?'<div class="c-chips">'+chips+'</div>':'')+
    '<div class="ix-kpis ix-enter" style="margin-top:12px">'+kpi('Temas · subtemas',temas+' · '+subs,'var(--ix-accent)')+kpi('Pendientes abiertos',pend.length,venc?'#d64545':'var(--c-tag)',venc?'<span class="ix-delta" style="color:#d64545">'+venc+' vencidos</span>':'')+kpi('Cambios esta semana',sem,'var(--c-sub)')+kpi('Última edición',corta(p.actualizado),'var(--c-der)','<span class="ix-delta">'+esc(ev.at(-1)?.autor||'—')+'</span>')+'</div>'+
    '<div class="c-grid"><div class="c-col c-col-side">'+(S.sec==='contexto'?toc:'')+mini+men+sin+'</div><article class="ix-card c-md">'+p.secciones[S.sec]+'</article></div>';
  const vecinos=new Set([S.id]);
  for(const l of D.grafo.links){const a=l.source,b=l.target;const de=x=>x===S.id||x.startsWith(S.id+'#');if(de(a))vecinos.add(b);if(de(b))vecinos.add(a)}
  crearGrafo($('#cvm'),$('#tipm'),{mini:true,filtro:n=>vecinos.has(n.id)&&n.tipo!=='subtema'||(n.tipo==='subtema'&&n.proyecto===S.id)});
  if(S.ir){const r=S.ir;S.ir=null;setTimeout(()=>irA(r),40)}else $('#ix-main').scrollTop=0;
}
function selProyecto(){return '<div class="c-mobile-pj"><select class="c-select" id="selp">'+ids.map(i=>'<option value="'+i+'"'+(i===S.id?' selected':'')+'>'+esc(nombre(i))+'</option>').join('')+'</select></div>'}
function irA(ruta){const el=document.getElementById(ancla(ruta));if(!el)return;el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.remove('c-flash');void el.offsetWidth;el.classList.add('c-flash')}

// ---------------------------------------------------------------- Pendientes
function vPendientes(v){
  const resp=[...new Set(D.pendientes.map(p=>p.responsable).filter(Boolean))].sort();
  const lista=D.pendientes.filter(p=>(!S.fp||p.proyecto===S.fp)&&(!S.fr||p.responsable===S.fr)&&(!S.fe||p.tags.includes(S.fe))&&(S.festado==='todos'||(S.festado==='cerrados'?p.hecho:!p.hecho))&&(!S.fv||(p.vence&&p.vence<hoy&&!p.hecho)))
    .sort((a,b)=>(a.hecho-b.hecho)||((a.vence||'9')>(b.vence||'9')?1:-1));
  const ab=D.pendientes.filter(p=>!p.hecho), venc=ab.filter(p=>p.vence&&p.vence<hoy).length, sem=ab.filter(p=>p.vence&&p.vence>=hoy&&p.vence<=new Date(Date.now()+7*864e5).toISOString().slice(0,10)).length;
  const tools='<select class="c-select" id="fp">'+opts(ids.map(i=>[i,nombre(i)]),S.fp,'Todos los proyectos')+'</select><select class="c-select" id="fr">'+opts(resp.map(r=>[r,'@'+r]),S.fr,'Cualquier responsable')+'</select><select class="c-select" id="festado">'+[['abiertos','Abiertos'],['cerrados','Cerrados'],['todos','Todos']].map(([k,l])=>'<option value="'+k+'"'+(S.festado===k?' selected':'')+'>'+l+'</option>').join('')+'</select><label class="c-check"><input type="checkbox" id="fv"'+(S.fv?' checked':'')+'> Vencidos</label>';
  v.innerHTML=head('Pendientes','Todos los proyectos en una sola lista. Las IAs los consultan con ctx_consultar sin leer nada más.',tools)+
    '<div class="ix-kpis ix-enter" style="margin-top:12px">'+kpi('Abiertos',ab.length,'var(--ix-accent)')+kpi('Vencidos',venc,'#d64545')+kpi('Vencen en 7 días',sem,'var(--c-der)')+kpi('Cerrados',D.pendientes.length-ab.length,'var(--c-tag)')+'</div>'+
    (S.fe?'<div class="c-chips"><button class="c-tag" style="--c:var(--c-tag)" data-fe="">#'+esc(S.fe)+' ✕</button></div>':'')+
    '<article class="ix-card" style="margin-top:12px">'+(lista.map(p=>'<div class="c-pend'+(p.hecho?' hecho':'')+'"><span class="bx"></span><div><span class="tx">'+esc(p.texto)+'</span><div class="meta">'+ref(p.proyecto)+(p.responsable?'<span class="c-tag" style="--c:var(--c-sub)">@'+esc(p.responsable)+'</span>':'')+p.tags.map(t=>'<button class="c-tag" style="--c:var(--c-tag)" data-fe="'+esc(t)+'">#'+esc(t)+'</button>').join('')+'</div></div>'+
      (p.vence?'<span class="c-tag'+(!p.hecho&&p.vence<hoy?' venc':'')+'">'+(p.hecho&&p.cerrado?'hecho '+corta(p.cerrado):'vence '+corta(p.vence+'T12:00'))+'</span>':'<span></span>')+'</div>').join('')||'<div class="c-empty">Sin pendientes con estos filtros.</div>')+
    '<p class="c-note" style="margin-top:12px">Formato en pendientes.md: <code>- [ ] texto @responsable vence:2026-12-01 #etiqueta</code></p></article>';
}

// ---------------------------------------------------------------- Automatizaciones
const SALUD={ok:['En marcha','#1f9d61'],atencion:['Con avisos','#e0782f'],error:['Con error','#d64545'],atrasada:['Atrasada','#d64545'],pausada:['Pausada','#6e746f'],sin_datos:['Sin ejecuciones','#6e746f']};
const ESTADO={activa:'#1f9d61',pausada:'#6e746f',en_construccion:'#4e66ff',rota:'#d64545'};
const num=v=>v==null?'—':(Math.round(v*100)/100).toLocaleString('es-MX');
function vAutos(v){
  const A=D.autos.filter(a=>!S.fp||a.proyecto===S.fp);
  const metas=D.autos.flatMap(a=>a.metas.filter(m=>m.meta!=null)), cumplen=metas.filter(m=>m.cumple).length;
  v.innerHTML=head('Automatizaciones','La idea de cada automatización, lo esperado, lo logrado y lo que falta.','<select class="c-select" id="fp">'+opts(ids.map(i=>[i,nombre(i)]),S.fp,'Todos los proyectos')+'</select>')+
    '<div class="ix-kpis ix-enter" style="margin-top:12px">'+kpi('Activas',D.autos.filter(a=>a.estado==='activa').length+' / '+D.autos.length,'var(--c-tag)')+kpi('Requieren atención',D.autos.filter(a=>['error','atrasada','atencion'].includes(a.salud)).length,'#d64545')+kpi('Metas cumplidas',cumplen+' / '+metas.length,'var(--ix-accent)')+kpi('Ejecuciones 7 días',D.autos.reduce((s,a)=>s+a.ejecuciones_7d,0),'var(--c-sub)')+'</div>'+
    (A.map(a=>{
      const [sl,sc]=SALUD[a.salud]||SALUD.sin_datos;
      const flujo=(a.disparador?'<div class="c-step trig"><small>Disparador</small>'+esc(a.disparador)+'</div>':'')+(a.pasos||[]).map((p,i)=>'<span class="c-arrow"></span><div class="c-step"><small>Paso '+(i+1)+'</small>'+esc(p)+'</div>').join('');
      const metasH=a.metas.map(m=>{const c=m.cumple===true?'#1f9d61':m.cumple===false?'#d64545':'var(--ix-muted)';const pct=m.avance==null?0:Math.round(m.avance*100);
        return '<div class="c-meta"><div class="top"><span>'+esc(m.metrica)+(m.periodo&&m.modo!=='ultimo'?' <span class="c-note">/ '+m.periodo+'</span>':'')+'</span><span><b style="color:'+c+'">'+num(m.logrado)+(m.unidad||'')+'</b> <span class="c-note">de '+(m.meta==null?'meta por definir':(m.mejor==='menor'?'≤ ':'')+num(m.meta)+(m.unidad||''))+'</span></span></div>'+(m.meta!=null?'<div class="c-bar" style="--c:'+c+'"><i style="width:'+pct+'%"></i></div>':'')+'</div>'}).join('')||'<p class="c-note">Sin metas definidas.</p>';
      const runs=a.recientes.slice().reverse();
      const barras=runs.length?'<div class="c-runs">'+runs.map(r=>'<i title="'+esc(fecha(r.ts)+' · '+r.estado+(r.nota?' · '+r.nota:''))+'" style="--c:'+(r.estado==='ok'?'#1f9d61':r.estado==='error'?'#d64545':'#e0782f')+';height:'+(r.estado==='ok'?100:r.estado==='parcial'?65:40)+'%"></i>').join('')+'</div>':'';
      return '<article class="ix-card c-auto"><header><div><h2>'+ICON.auto.replace('<svg','<svg style="width:18px;height:18px;vertical-align:-3px;margin-right:6px;color:var(--c-der)"')+esc(a.nombre)+'</h2><div class="c-chips" style="margin-top:6px">'+(a.proyecto?ref(a.proyecto):'')+(a.sistemas||[]).map(x=>'<span class="c-tag" style="--c:var(--c-sub)">'+esc(x)+'</span>').join('')+(a.responsable?'<span class="c-tag">@'+esc(a.responsable)+'</span>':'')+'</div></div>'+
        '<div style="display:flex;gap:8px;align-items:center"><span class="c-st" style="--c:'+(ESTADO[a.estado]||'#6e746f')+'">'+esc((a.estado||'').replace('_',' '))+'</span>'+(a.salud===a.estado?'':'<span class="c-st" style="--c:'+sc+'">'+sl+'</span>')+'</div></header>'+
        (a.idea?'<p class="idea">'+esc(a.idea)+'</p>':'')+(flujo?'<div class="c-flow">'+flujo+'</div>':'')+
        '<div class="c-cols"><div><h4>Esperado vs logrado</h4>'+metasH+'</div><div><h4>Lo que falta ('+a.faltante.length+')</h4>'+(a.faltante.length?'<ul class="c-falta" style="padding-left:18px;margin:0">'+a.faltante.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>':'<p class="c-note">Nada pendiente.</p>')+'</div>'+
        '<div><h4>Ejecuciones</h4><p class="c-note" style="margin:0">Última: '+(a.ultima?fecha(a.ultima.ts)+' · '+esc(a.ultima.estado):'—')+'</p><p class="c-note" style="margin:2px 0 0">7 días: '+a.ejecuciones_7d+' · errores: '+a.errores_7d+(a.cada_horas?' · cada '+a.cada_horas+' h':'')+'</p>'+barras+(a.ultima?.nota?'<p class="c-note" style="margin-top:8px">'+esc(a.ultima.nota)+'</p>':'')+'</div></div></article>'}).join('')||'<article class="ix-card c-empty" style="margin-top:12px">Sin automatizaciones. Cualquier IA conectada puede crearlas con ctx_automatizacion.</article>');
}

// ---------------------------------------------------------------- Línea de tiempo
const PAL=['#4e66ff','#e0782f','#1f9d61','#8b5cf6','#d64545','#0e9cb0','#c2417a','#7a8a12','#5b6b7a','#b8860b'];
const colorDe=id=>PAL[ids.indexOf(id)%PAL.length];
const pad=n=>String(n).padStart(2,'0');
const ESC={hora:{n:'Hora',key:d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours()),paso:d=>d.setHours(d.getHours()+1),lab:d=>pad(d.getHours()),grp:d=>d.getHours()===0,grpLab:d=>d.toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short'}),w:38,max:24*7},
  dia:{n:'Día',key:d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),paso:d=>d.setDate(d.getDate()+1),lab:d=>d.getDate(),grp:d=>d.getDate()===1,grpLab:d=>d.toLocaleDateString('es-MX',{month:'long',year:'numeric'}),w:40,max:400},
  mes:{n:'Mes',key:d=>d.getFullYear()+'-'+pad(d.getMonth()+1),paso:d=>d.setMonth(d.getMonth()+1),lab:d=>d.toLocaleDateString('es-MX',{month:'short'}),grp:d=>d.getMonth()===0,grpLab:d=>String(d.getFullYear()),w:64,max:240},
  'año':{n:'Año',key:d=>String(d.getFullYear()),paso:d=>d.setFullYear(d.getFullYear()+1),lab:d=>d.getFullYear(),grp:()=>false,grpLab:()=>'',w:90,max:50}};
function inicioDe(esc,d){const x=new Date(d);x.setMinutes(0,0,0);if(esc!=='hora')x.setHours(0);if(esc==='mes'||esc==='año')x.setDate(1);if(esc==='año')x.setMonth(0);return x}
function pesos(){
  const w={};for(const id of ids){const p=D.proyectos[id],ev=D.eventos.filter(e=>e.id===id),pa=D.pendientes.filter(x=>x.proyecto===id&&!x.hecho),ve=pa.filter(x=>x.vence&&x.vence<hoy).length,au=D.autos.filter(a=>a.proyecto===id);
    const rec=ev.filter(e=>Date.now()-new Date(e.ts)<14*864e5).length;
    w[id]={total:ev.length+p.indice.length*2+pa.length*3+ve*5+au.length*4+rec*2,ev:ev.length,pa:pa.length,ve,au:au.length,rec}}
  const mx=Math.max(1,...Object.values(w).map(x=>x.total));for(const k in w)w[k].n=w[k].total/mx;return w;
}
function vLinea(v){
  S.esc=S.esc||'dia';const E=ESC[S.esc],W=pesos();
  const filas=ids.slice().sort((a,b)=>W[b].total-W[a].total);
  const evs=D.eventos.filter(e=>e.id&&D.proyectos[e.id]);
  const futuros=D.pendientes.filter(p=>p.vence&&D.proyectos[p.proyecto]).map(p=>new Date(p.vence+'T12:00'));
  const fechas=[...evs.map(e=>new Date(e.ts)),...futuros,new Date()];
  let ini=inicioDe(S.esc,new Date(Math.min(...fechas))),fin=inicioDe(S.esc,new Date(Math.max(...fechas)));
  const minimo={hora:36,dia:21,mes:12,'año':5}[S.esc],antes=new Date();for(let i=0;i<minimo-3;i++){const x=new Date(antes);({hora:()=>antes.setHours(antes.getHours()-1),dia:()=>antes.setDate(antes.getDate()-1),mes:()=>antes.setMonth(antes.getMonth()-1),'año':()=>antes.setFullYear(antes.getFullYear()-1)})[S.esc]()}
  const tope=inicioDe(S.esc,antes);if(tope<ini)ini=tope;const desp=new Date();for(let i=0;i<2;i++)E.paso(desp);if(inicioDe(S.esc,desp)>fin)fin=inicioDe(S.esc,desp);
  const cols=[];for(const d=new Date(ini);d<=fin&&cols.length<E.max+60;E.paso(d))cols.push(new Date(d));
  while(cols.length>E.max)cols.shift();
  const keyHoy=E.key(new Date()),idxCol={};cols.forEach((d,i)=>idxCol[E.key(d)]=i);
  const cuenta={},maxC={v:1};for(const e of evs){const k=E.key(new Date(e.ts));if(idxCol[k]===undefined)continue;const c=(cuenta[e.id+'|'+k]||=[]);c.push(e);maxC.v=Math.max(maxC.v,c.length)}
  const due={};for(const p of D.pendientes)if(p.vence&&D.proyectos[p.proyecto]){const k=E.key(new Date(p.vence+'T12:00'));(due[p.proyecto+'|'+k]||=[]).push(p)}
  const rowH=id=>Math.round(60+W[id].n*30);
  let h='<div class="corner"></div>';
  cols.forEach((d,i)=>{const k=E.key(d);h+='<div class="h'+(E.grp(d)?' grp':'')+(k===keyHoy?' hoy':'')+'" style="grid-row:1;grid-column:'+(i+2)+'" title="'+esc(E.grpLab(d))+'">'+(E.grp(d)?esc(E.grpLab(d)):esc(E.lab(d)))+'</div>'});
  filas.forEach((id,r)=>{const p=D.proyectos[id],w=W[id],c=colorDe(id),row=r+2;
    h+='<div class="lab" style="grid-row:'+row+';--c:'+c+'" data-p="'+id+'"><b>'+esc(p.nombre)+'</b><div class="w"><i style="width:'+Math.max(4,Math.round(w.n*100))+'%"></i></div><small>'+w.ev+' cambios · '+w.pa+' pend.'+(w.ve?' · <span style="color:#d64545">'+w.ve+' vencidos</span>':'')+(w.au?' · ⚡'+w.au:'')+'</small></div>';
    cols.forEach((d,i)=>{const k=E.key(d),l=cuenta[id+'|'+k],dv=due[id+'|'+k];
      const sz=l?Math.round(10+Math.sqrt(l.length/maxC.v)*(18+w.n*14)):0, op=(0.55+0.45*w.n).toFixed(2);
      h+='<div class="cel'+(k===keyHoy?' hoy':'')+(k>keyHoy?' fin':'')+'" style="grid-row:'+row+';grid-column:'+(i+2)+'">'+(l?'<button class="c-dot'+(S.tlsel===id+'|'+k?' sel':'')+'" data-tl="'+id+'|'+k+'" style="--c:'+c+';--o:'+op+';width:'+sz+'px;height:'+sz+'px" title="'+l.length+' cambios"></button>':'')+(dv?'<span class="c-due'+(dv.every(x=>x.hecho)?' ok':'')+'" title="'+esc(dv.map(x=>x.texto).join(' · '))+'"></span>':'')+'</div>'})});
  const segE='<div class="ix-seg is-light">'+Object.entries(ESC).map(([k,x])=>'<button type="button" data-esc="'+k+'" class="'+(S.esc===k?'is-active':'')+'">'+x.n+'</button>').join('')+'</div>';
  let det='';
  if(S.tlsel&&cuenta[S.tlsel]){const [pid,k]=S.tlsel.split('|');const l=cuenta[S.tlsel];
    det='<article class="ix-card" style="margin-top:12px"><h3>'+esc(nombre(pid))+' · '+esc(k.replace('T',' ')+(S.esc==='hora'?':00':''))+' · '+l.length+' cambios</h3><ul class="c-tl">'+l.map(e=>'<li><time>'+hora(e.ts)+'</time><b>'+esc(e.autor)+'</b><span>'+(e.tema?ref(e.id,e.tema)+' ':'')+esc(e.nota)+'</span></li>').join('')+'</ul></article>'}
  v.innerHTML=head('Línea de tiempo','Cada fila es un proyecto: más alta y más intensa cuanto más pesa (actividad, temas, pendientes, vencidos y automatizaciones). Cada punto agrupa los cambios del periodo; los rombos marcan vencimientos.',segE)+
    '<article class="ix-card c-tlw"><div class="c-tls" id="tls"><div class="c-tlg" style="grid-template-columns:220px repeat('+cols.length+','+E.w+'px);grid-template-rows:34px '+filas.map(id=>rowH(id)+'px').join(' ')+'">'+h+'</div></div></article>'+det;
  const sc=$('#tls');if(sc){const i=idxCol[keyHoy]??cols.length-1;sc.scrollLeft=Math.max(0,(i+1)*E.w-sc.clientWidth+260)}
}

// ---------------------------------------------------------------- Exportar e importar
function vDatos(v){
  const sel=S.expSel||new Set(ids);S.expSel=sel;
  const card=(t,b)=>'<article class="ix-card" style="margin-top:12px"><h3>'+t+'</h3>'+b+'</article>';
  const exp='<p class="c-note">Elige qué exportar. JSON sirve para importar en otra instancia de control (por ejemplo, migrar de esta cuenta a control.interfaz.digital); Markdown es para leer o guardar fuera.</p>'+
    '<div class="c-pjs">'+ids.map(i=>'<label><input type="checkbox" data-exp="'+i+'"'+(sel.has(i)?' checked':'')+'> '+esc(nombre(i))+'</label>').join('')+'</div>'+
    '<div class="c-form"><label>Desde<input type="date" id="xd"></label><label>Hasta<input type="date" id="xh"></label>'+
    '<label>Etiqueta<select class="c-select" id="xe"><option value="">Cualquiera</option>'+D.etiquetas.map(e=>'<option>'+esc(e.tag)+'</option>').join('')+'</select></label>'+
    '<label>Tema contiene<input type="text" id="xt" placeholder="ej. Integraciones"></label></div>'+
    '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center"><label class="c-check"><input type="checkbox" id="xr"> Incluir proyectos relacionados y enlazados</label>'+
    '<select class="c-select" id="xf"><option value="json">JSON (importable)</option><option value="md">Markdown (.tar.gz)</option></select>'+
    '<button class="ix-btn ix-btn-accent ix-press" type="button" id="xgo">Descargar</button></div>';
  const imp=D.usuario?.admin?card('Importar','<p class="c-note">Sube un control-export.json. Los proyectos que ya existen se omiten, se reemplazan o se importan con otro id.</p><div class="c-form"><label>Archivo<input type="file" id="if" accept=".json,application/json"></label><label>Si ya existe<select class="c-select" id="im"><option value="omitir">Omitir</option><option value="renombrar">Importar con otro id</option><option value="reemplazar">Reemplazar</option></select></label><label>Visible para (correos, opcional)<input type="text" id="ia" placeholder="persona@correo.com, otra@correo.com"></label></div><button class="ix-btn ix-btn-accent ix-press" type="button" id="igo">Importar</button><div id="ir"></div>'):'';
  v.innerHTML=head('Exportar e importar','Todo, por proyecto, por fechas o por temas relacionados.')+card('Exportar',exp)+imp;
}
async function hacerImport(){
  const f=$('#if').files[0];if(!f)return;const out=$('#ir');out.innerHTML='<div class="c-res-box">Importando…</div>';
  try{const data=JSON.parse(await f.text());const acceso=$('#ia').value.split(',').map(x=>x.trim()).filter(Boolean);
    const r=await fetch('/web/importar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({data,modo:$('#im').value,acceso:acceso.length?acceso:undefined})});
    const j=await r.json();if(!r.ok)throw new Error(j.error);
    out.innerHTML='<div class="c-res-box">Listo: '+j.creados.length+' nuevos, '+j.reemplazados.length+' reemplazados, '+Object.keys(j.renombrados).length+' con otro id, '+j.omitidos.length+' omitidos, '+j.automatizaciones+' automatizaciones, '+j.eventos+' eventos. Recarga la página para verlos.</div>'}
  catch(e){out.innerHTML='<div class="c-res-box" style="color:#d64545">'+esc(e.message)+'</div>'}
}
function descargar(){
  const q=new URLSearchParams();const sel=[...S.expSel];if(sel.length&&sel.length<ids.length)q.set('proyectos',sel.join(','));
  for(const [k,id] of [['desde','xd'],['hasta','xh'],['etiqueta','xe'],['tema','xt']]){const v=$('#'+id).value.trim();if(v)q.set(k,v)}
  if($('#xr').checked)q.set('relacionados','1');q.set('formato',$('#xf').value);location.href='/web/exportar?'+q;
}
async function compartir(id){
  const p=D.proyectos[id],h=$('#hist');$('#ovh').classList.add('on');
  const todos=[...new Set([...(D.usuarios||[]),...(p.acceso||[])])];
  h.innerHTML='<h3>Quién ve '+esc(p.nombre)+'</h3><p class="c-note">El admin siempre ve todo. Marca quién más puede verlo y escribir en él.</p><div class="c-pjs">'+todos.map(e=>'<label><input type="checkbox" data-acc="'+esc(e)+'"'+((p.acceso||[]).includes(e)?' checked':'')+'> '+esc(e)+'</label>').join('')+'</div>'+
    '<div class="c-form"><label>Otro correo<input type="email" id="acc-extra" placeholder="persona@correo.com"></label></div><button class="ix-btn ix-btn-accent ix-press" type="button" id="acc-go" data-id="'+id+'">Guardar</button><div id="acc-r"></div>';
}
async function guardarAcceso(id){
  const acceso=[...document.querySelectorAll('[data-acc]')].filter(x=>x.checked).map(x=>x.dataset.acc);const ex=$('#acc-extra').value.trim();if(ex)acceso.push(ex);
  const r=await fetch('/web/proyectos/'+id+'/acceso',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({acceso})});const j=await r.json();
  if(!r.ok){$('#acc-r').innerHTML='<p class="c-note" style="color:#d64545">'+esc(j.error)+'</p>';return}
  D.proyectos[id].acceso=j.ficha.acceso;cerrarOv();render();
}

// ---------------------------------------------------------------- Bitácora
function vBitacora(v){
  const autores=[...new Set(D.eventos.map(e=>e.autor))].sort();
  const ev=D.eventos.filter(e=>(!S.fp||e.id===S.fp)&&(!S.fa||e.autor===S.fa));
  const dias={};for(const e of ev)(dias[e.ts.slice(0,10)]||=[]).push(e);
  const tools='<select class="c-select" id="fp">'+opts(ids.map(i=>[i,nombre(i)]),S.fp,'Todos los proyectos')+'</select><select class="c-select" id="fa">'+opts(autores.map(a=>[a,a]),S.fa,'Todos los autores')+'</select>';
  v.innerHTML=head('Bitácora','Qué cambió cada día, quién lo hizo y en qué tema.',tools)+
    (Object.keys(dias).sort().reverse().map(d=>{const l=dias[d],pr=[...new Set(l.map(e=>e.id).filter(Boolean))],au=[...new Set(l.map(e=>e.autor))];
      return '<article class="ix-card c-day"><header><h2>'+esc(diaLargo(d))+'</h2><span class="c-note">'+l.length+' cambios · '+esc(au.join(', '))+'</span></header><div class="c-chips" style="margin:0 0 6px">'+pr.map(p=>ref(p)).join('')+'</div><ul class="c-tl">'+
      l.map(e=>'<li><time>'+hora(e.ts)+'</time><b>'+esc(e.autor)+'</b><span>'+(e.id&&D.proyectos[e.id]&&e.tema?ref(e.id,e.tema)+' ':'')+esc(e.nota)+'</span></li>').join('')+'</ul></article>'}).join('')||'<article class="ix-card c-empty">Sin cambios registrados.</article>');
}
function vPrincipal(v){v.innerHTML=head('Contexto principal','Lo que toda IA lee al iniciar: quiénes somos, cómo se organiza y el protocolo.')+'<article class="ix-card c-md" style="margin-top:12px">'+D.principal+'</article>'}
function vConectar(v){
  const C=D.conexion,row=(l,val)=>'<p class="c-note">'+l+'</p><div class="c-copy"><code>'+esc(val)+'</code><button class="ix-btn ix-btn-ghost ix-press" data-copy="'+esc(val)+'">Copiar</button></div>';
  const card=(t,b)=>'<article class="ix-card" style="margin-top:12px"><h3>'+t+'</h3>'+b+'</article>';
  if(!C.mcp){v.innerHTML=head('Conectar una IA','Entra con tu cuenta de Google al conectar.')+card('Claude, ChatGPT, Cursor y cualquier cliente MCP',row('Agrega un conector personalizado con esta URL. Al conectar te pedirá entrar con Google.',C.mcpOauth)+row('Claude Code (terminal):','claude mcp add --transport http control '+C.mcpOauth));return}
  v.innerHTML=head('Conectar una IA','Con Google para el equipo; enlaces con token solo como respaldo.')+
  card('Claude (web, app y Claude Code)',row('Configuración → Conectores → Agregar conector personalizado. Al conectar te pide entrar con Google.',C.mcpOauth)+row('Claude Code (terminal):','claude mcp add --transport http control '+C.mcpOauth))+
  card('ChatGPT',row('Configuración → Apps y conectores → Modo desarrollador → Crear. Autenticación: OAuth.',C.mcpOauth))+
  card('Cursor, Windsurf, VS Code y otros clientes MCP',row('Agregar a mcp.json:',JSON.stringify({mcpServers:{control:{url:C.mcpOauth}}})))+
  card('Perplexity, Gemini y otras IAs sin MCP (solo lectura)',row('Pega el enlace y pide que lo lea. Para un proyecto agrega /<id>; para un tema, /<id>/<Tema>.',C.lectura))+
  card('Automatizaciones (API REST)',row('Base:',C.api)+row('Encabezado:','Authorization: Bearer '+C.apiToken)+row('Registrar un evento:','curl -X POST '+C.api+'/proyectos/ID/registro -H "Authorization: Bearer '+C.apiToken+'" -H "Content-Type: application/json" -d \\'{"evento":"Correo enviado a X","autor":"outreach"}\\''))+
  card('Respaldo sin Google',row('Para clientes sin OAuth. Da acceso completo: no lo compartas.',C.mcp))+
  card('Instrucción sugerida para cualquier IA',row('Pégala en sus instrucciones personalizadas:','Usa el conector "control" como memoria de proyectos. Al iniciar llama ctx_inicio una vez; lee solo el índice y el tema necesario; guarda lo relevante con ctx_escribir, enlaza con [[proyecto#Tema]] y etiqueta con #palabra; si surge un proyecto nuevo, propónlo.'));
}

// ---------------------------------------------------------------- Grafo
const GRAFOS=[];
const G={temas:true,subs:true,tags:true,enl:true,q:'',t:null,pos:{},cam:null};
const tiempos=D.grafo.nodes.map(n=>n.t).filter(Boolean).map(t=>+new Date(t)).sort((a,b)=>a-b);
const T0=tiempos[0]||Date.now(), T1=Math.max(tiempos.at(-1)||Date.now(),T0+1);
function vGrafo(v){
  if(G.modo==='3d')return vNebulosa(v);
  const tl=G.t??T1;
  v.innerHTML=head('Grafo','Proyectos, temas, enlaces y etiquetas: cómo se conectan, se unifican y se ramifican.',segModo()+'<label class="ix-search">'+ICON.buscar+'<input type="search" id="gq" placeholder="Resaltar…" value="'+esc(G.q)+'"></label>')+
  '<article class="ix-card c-graph" style="margin-top:12px"><canvas class="c-cv" id="cv"></canvas><div class="c-gbar">'+
  [['gt','Temas',G.temas],['gs','Subtemas',G.subs],['gg','Etiquetas',G.tags],['ge','Enlaces [[ ]]',G.enl]].map(([i,l,c])=>'<label><input type="checkbox" id="'+i+'"'+(c?' checked':'')+'> '+l+'</label>').join('')+
  '<div class="c-ley"><i style="border-color:var(--ix-accent)"></i>Relación</div><div class="c-ley"><i style="border-color:var(--c-der);border-top-width:3px"></i>Deriva (ramifica)</div><div class="c-ley"><i style="border-color:var(--c-sub);border-top-style:dashed"></i>Tema compartido</div><div class="c-ley"><i style="border-color:var(--ix-accent);border-top-style:dotted;border-top-width:3px"></i>Enlace [[ ]]</div><div class="c-ley"><i style="border-color:var(--c-tag)"></i>Etiqueta</div><div class="c-ley"><i style="border-color:var(--c-der);border-top-width:2px"></i>⚡ Automatización</div>'+
  '<span class="c-note" style="margin:0">Arrastra · rueda o pellizco para zoom · toca para abrir</span></div><div class="c-tip" id="tip"></div>'+
  '<div class="c-time"><button type="button" id="play" aria-label="Animar crecimiento">'+ICON.play+'</button><input type="range" id="tl" min="'+T0+'" max="'+T1+'" value="'+tl+'" step="'+Math.max(1,Math.round((T1-T0)/400))+'"><span id="tlv">'+fecha(tl)+'</span></div>'+
  (D.grafo.nodes.length?'':'<div class="c-empty" style="position:absolute;inset:40% 0 auto">El grafo aparece cuando existan proyectos.</div>')+'</article>';
  if(D.grafo.nodes.length)crearGrafo($('#cv'),$('#tip'),{principal:true});
}
function crearGrafo(cv,tip,{mini,principal,filtro}){
  if(!cv)return;
  const st={run:true};GRAFOS.push(st);
  const ctx=cv.getContext('2d'),col=k=>getComputedStyle(document.body).getPropertyValue(k).trim()||'#888';
  const vis=n=>(filtro?filtro(n):true)&&(mini||(n.tipo==='proyecto'||(n.tipo==='tema'&&G.temas)||(n.tipo==='subtema'&&G.subs&&G.temas)||(n.tipo==='etiqueta'&&G.tags)||n.tipo==='automatizacion'));
  const prev=principal?G.pos:{};
  const nodes=D.grafo.nodes.filter(vis).map((n,i)=>({...n,tm:n.t?+new Date(n.t):T0,x:prev[n.id]?.x??Math.cos(i*2.4)*(50+i*5),y:prev[n.id]?.y??Math.sin(i*2.4)*(50+i*5),vx:0,vy:0,r:n.tipo==='proyecto'?14:n.tipo==='tema'?7:n.tipo==='etiqueta'?6:n.tipo==='automatizacion'?8:4.5}));
  const byId=Object.fromEntries(nodes.map(n=>[n.id,n]));
  const links=D.grafo.links.filter(l=>mini||l.tipo!=='enlace'||G.enl).map(l=>({...l,s:byId[l.source],t:byId[l.target]})).filter(l=>l.s&&l.t);
  const vec={};links.forEach(l=>{(vec[l.s.id]||=new Set).add(l.t.id);(vec[l.t.id]||=new Set).add(l.s.id)});
  for(const n of nodes)if(n.tipo==='proyecto')n.r=(mini?10:13)+Math.min(10,(vec[n.id]?.size||0)*.8);
  const LEN={relacion:190,deriva:150,contiene:85,compartido:130,enlace:150,etiqueta:110,automatiza:100},STR={relacion:.04,deriva:.06,contiene:.12,compartido:.02,enlace:.03,etiqueta:.03,automatiza:.06};
  let W,H,dpr,cam=principal&&G.cam?G.cam:{x:0,y:0,k:mini?.75:nodes.length<40?1.3:nodes.length<120?1:.7},alpha=Object.keys(prev).length?.3:1,drag=null,hover=null,moved=false;
  const size=()=>{dpr=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr};size();addEventListener('resize',size);
  const vivo=n=>!principal||n.tm<=(G.t??T1);
  function tick(){
    const act=nodes.filter(vivo);
    for(let i=0;i<act.length;i++)for(let j=i+1;j<act.length;j++){const a=act[i],b=act[j];let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy||.01;if(d2>250000)continue;const f=(a.tipo==='proyecto'&&b.tipo==='proyecto'?2600:1100)/d2*alpha,d=Math.sqrt(d2);dx/=d;dy/=d;a.vx-=dx*f;a.vy-=dy*f;b.vx+=dx*f;b.vy+=dy*f}
    for(const l of links){if(!vivo(l.s)||!vivo(l.t))continue;const dx=l.t.x-l.s.x,dy=l.t.y-l.s.y,d=Math.hypot(dx,dy)||.01,f=(d-LEN[l.tipo]*(mini?.6:1))*STR[l.tipo]*alpha;l.s.vx+=dx/d*f;l.s.vy+=dy/d*f;l.t.vx-=dx/d*f;l.t.vy-=dy/d*f}
    for(const n of act){n.vx-=n.x*.004*alpha;n.vy-=n.y*.004*alpha;if(n===drag)continue;n.vx*=.82;n.vy*=.82;n.x+=n.vx;n.y+=n.vy}
    alpha=Math.max(alpha*.992,.02);
  }
  const S2W=(x,y)=>[(x-W/2-cam.x)/cam.k,(y-H/2-cam.y)/cam.k];
  function draw(){
    const acc=col('--ix-accent'),ink=col('--ix-ink'),mut=col('--ix-muted'),surf=col('--ix-surface'),der=col('--c-der'),sub=col('--c-sub'),tag=col('--c-tag');
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(W/2+cam.x,H/2+cam.y);ctx.scale(cam.k,cam.k);
    const q=principal?G.q.toLowerCase():'',foco=hover?new Set([hover.id,...(vec[hover.id]||[])]):null;
    for(const l of links){if(!vivo(l.s)||!vivo(l.t))continue;const dim=foco&&!(foco.has(l.s.id)&&foco.has(l.t.id));ctx.globalAlpha=dim?.1:l.tipo==='contiene'?.35:.8;
      ctx.strokeStyle=l.tipo==='automatiza'?der:l.tipo==='deriva'?der:l.tipo==='compartido'?sub:l.tipo==='etiqueta'?tag:l.tipo==='contiene'?mut:acc;
      ctx.lineWidth=(l.tipo==='deriva'?3:l.tipo==='contiene'?1:l.tipo==='enlace'?2.2:1.6)/Math.sqrt(cam.k);ctx.setLineDash(l.tipo==='compartido'?[6,5]:l.tipo==='enlace'?[2,4]:l.tipo==='etiqueta'?[1,3]:[]);
      ctx.beginPath();ctx.moveTo(l.s.x,l.s.y);ctx.lineTo(l.t.x,l.t.y);ctx.stroke();
      if(l.tipo==='deriva'||l.tipo==='enlace'){const a=Math.atan2(l.t.y-l.s.y,l.t.x-l.s.x),x=l.t.x-Math.cos(a)*(l.t.r+3),y=l.t.y-Math.sin(a)*(l.t.r+3);ctx.setLineDash([]);ctx.fillStyle=l.tipo==='deriva'?der:acc;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(a-.4)*9,y-Math.sin(a-.4)*9);ctx.lineTo(x-Math.cos(a+.4)*9,y-Math.sin(a+.4)*9);ctx.fill()}}
    ctx.setLineDash([]);
    for(const n of nodes){if(!vivo(n))continue;const hit=q&&(n.nombre||'').toLowerCase().includes(q),dim=(foco&&!foco.has(n.id))||(q&&!hit),yo=mini&&(n.id===S.id);ctx.globalAlpha=dim?.18:1;
      if(n.tipo==='proyecto'){ctx.globalAlpha=dim?.06:.16;ctx.beginPath();ctx.arc(n.x,n.y,n.r+7,0,7);ctx.fillStyle=acc;ctx.fill();ctx.globalAlpha=dim?.18:1}
      ctx.beginPath();if(n.tipo==='etiqueta'){ctx.rect(n.x-n.r,n.y-n.r,n.r*2,n.r*2)}else if(n.tipo==='automatizacion'){ctx.moveTo(n.x,n.y-n.r*1.3);ctx.lineTo(n.x+n.r*1.3,n.y);ctx.lineTo(n.x,n.y+n.r*1.3);ctx.lineTo(n.x-n.r*1.3,n.y);ctx.closePath()}else ctx.arc(n.x,n.y,n.r,0,7);
      ctx.fillStyle=n.tipo==='proyecto'?(n.estado==='activo'?acc:mut):n.tipo==='etiqueta'?tag:n.tipo==='automatizacion'?der:surf;ctx.fill();
      if(n.tipo!=='proyecto'&&n.tipo!=='etiqueta'&&n.tipo!=='automatizacion'||hit||yo){ctx.lineWidth=(hit||yo?3:1.6)/cam.k;ctx.strokeStyle=hit?der:yo?ink:n.tipo==='tema'?acc:sub;ctx.stroke()}
      if(n.tipo!=='subtema'||cam.k>1.2||n===hover||hit){ctx.fillStyle=n.tipo==='etiqueta'?tag:n.tipo==='automatizacion'?der:ink;ctx.font=(n.tipo==='proyecto'?'780 13px':n.tipo==='tema'?'650 11.5px':'500 10.5px')+' system-ui,-apple-system,sans-serif';ctx.textAlign='center';ctx.fillText(n.nombre,n.x,n.y+n.r+(n.tipo==='proyecto'?18:13))}}
    ctx.restore();ctx.globalAlpha=1;
  }
  function loop(){if(!st.run||!document.body.contains(cv))return;tick();draw();if(principal){for(const n of nodes)G.pos[n.id]={x:n.x,y:n.y};G.cam=cam}requestAnimationFrame(loop)}
  loop();
  const pick=(mx,my)=>{const[x,y]=S2W(mx,my);let best=null,bd=1e9;for(const n of nodes){if(!vivo(n))continue;const d=Math.hypot(n.x-x,n.y-y);if(d<n.r+7/cam.k&&d<bd){bd=d;best=n}}return best};
  const pts=new Map();let pinch=null,pan=null;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const r=cv.getBoundingClientRect();pts.set(e.pointerId,[e.clientX-r.left,e.clientY-r.top]);moved=false;
    if(pts.size===2){const[a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),k:cam.k};drag=null;pan=null;return}
    const n=pick(e.clientX-r.left,e.clientY-r.top);if(n){drag=n;alpha=Math.max(alpha,.3)}else pan={x:e.clientX-cam.x,y:e.clientY-cam.y}});
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;if(pts.has(e.pointerId))pts.set(e.pointerId,[mx,my]);
    if(pinch&&pts.size===2){const[a,b]=[...pts.values()];cam.k=Math.min(4,Math.max(.25,pinch.k*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d));moved=true;return}
    if(drag){const[x,y]=S2W(mx,my);if(Math.hypot(drag.x-x,drag.y-y)>2)moved=true;drag.x=x;drag.y=y;drag.vx=drag.vy=0;return}
    if(pan){cam.x=e.clientX-pan.x;cam.y=e.clientY-pan.y;moved=true;return}
    hover=pick(mx,my);cv.style.cursor=hover?'pointer':'grab';
    if(hover&&tip){tip.style.display='block';tip.style.left=Math.min(mx+14,W-290)+'px';tip.style.top=(my+12)+'px';tip.innerHTML='<b>'+esc(hover.nombre)+'</b><br><span class="c-note">'+(hover.tipo==='proyecto'?esc(hover.resumen):hover.tipo==='etiqueta'?(vec[hover.id]?.size||0)+' lugares':hover.tipo==='automatizacion'?'Automatización · '+esc(hover.estado):esc(nombre(hover.proyecto))+' › '+esc(hover.ruta)+' · '+hover.chars+' caracteres')+'</span>'}else if(tip)tip.style.display='none'});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;
    if(!moved&&drag){const n=drag;drag=null;
      if(n.tipo==='etiqueta'){go({vista:'pendientes',fe:n.nombre.slice(1),festado:'todos'});return}
      if(n.tipo==='automatizacion'){go({vista:'automatizaciones'});return}
      go(n.tipo==='proyecto'?{vista:'proyecto',id:n.id,sec:'contexto'}:{vista:'proyecto',id:n.proyecto,sec:'contexto',ir:n.ruta});return}
    drag=null;pan=null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),mx=e.clientX-r.left-W/2,my=e.clientY-r.top-H/2,k=Math.min(4,Math.max(.25,cam.k*Math.exp(-e.deltaY*.0015)));cam.x=mx-(mx-cam.x)*k/cam.k;cam.y=my-(my-cam.y)*k/cam.k;cam.k=k},{passive:false});
}
let playing=null;
function animar(){
  if(playing){clearInterval(playing);playing=null;return}
  G.t=T0;let paso=(T1-T0)/180;
  playing=setInterval(()=>{G.t=Math.min(T1,G.t+paso);const r=$('#tl');if(!r){clearInterval(playing);playing=null;return}r.value=G.t;$('#tlv').textContent=fecha(G.t);if(G.t>=T1){clearInterval(playing);playing=null}},33);
}

// ---------------------------------------------------------------- Grafo 3D tipo nebulosa (órbita)
function segModo(){return '<div class="ix-seg is-light">'+[['2d','Mapa 2D'],['3d','Nebulosa 3D']].map(([k,l])=>'<button type="button" data-gmodo="'+k+'" class="'+((G.modo||'2d')===k?'is-active':'')+'">'+l+'</button>').join('')+'</div>'}
const N3={rot:true,temas:true,subs:true,tags:false,solo:null,q:''};
function vNebulosa(v){
  v.innerHTML=head('Nebulosa','Cada proyecto es una nube de su color; sus temas y subtemas orbitan dentro. Arrastra para girar, rueda o pellizco para acercarte, toca un punto para abrirlo.',segModo()+'<label class="ix-search">'+ICON.buscar+'<input type="search" id="nq" placeholder="Buscar estrella…" value="'+esc(N3.q)+'"></label>')+
    '<article class="ix-card c-neb" style="margin-top:12px"><canvas id="cvn"></canvas><div class="c-nbar">'+
    [['nr','Rotación automática',N3.rot],['nt','Temas',N3.temas],['ns','Subtemas',N3.subs],['ng','Etiquetas',N3.tags]].map(([i,l,c])=>'<label><input type="checkbox" id="'+i+'"'+(c?' checked':'')+'> '+l+'</label>').join('')+
    '<p class="c-note">Doble clic: centrar · Esc: ver todo</p></div><div class="c-nleg">'+ids.map(i=>'<button type="button" data-nsolo="'+i+'" style="--c:'+colorDe(i)+';'+(N3.solo&&N3.solo!==i?'opacity:.45':'')+'"><i></i>'+esc(nombre(i))+'</button>').join('')+'</div><div class="c-tip" id="tipn"></div></article>';
  crearNebulosa($('#cvn'),$('#tipn'));
}
function crearNebulosa(cv,tip){
  const st={run:true};GRAFOS.push(st);
  const ctx=cv.getContext('2d');
  const vis=n=>n.tipo==='proyecto'||n.tipo==='automatizacion'||(n.tipo==='tema'&&N3.temas)||(n.tipo==='subtema'&&N3.subs&&N3.temas)||(n.tipo==='etiqueta'&&N3.tags);
  const rnd=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return()=>{h=(h*1103515245+12345)|0;return((h>>>0)%10000)/10000}};
  const proy=id=>id.includes('#')?id.split('#')[0]:id.startsWith('auto:')?(D.autos.find(a=>'auto:'+a.id===id)?.proyecto||null):null;
  const nodes=D.grafo.nodes.filter(vis).map(n=>{const r=rnd(n.id);const p=n.tipo==='proyecto'?n.id:(n.proyecto||proy(n.id));return{...n,p,col:p?colorDe(p):'#7ef0c2',x:(r()-.5)*300,y:(r()-.5)*300,z:(r()-.5)*300,vx:0,vy:0,vz:0,r:n.tipo==='proyecto'?9:n.tipo==='tema'?4.2:n.tipo==='automatizacion'?5:n.tipo==='etiqueta'?3.2:2.6}});
  const byId=Object.fromEntries(nodes.map(n=>[n.id,n]));
  const links=D.grafo.links.map(l=>({...l,s:byId[l.source],t:byId[l.target]})).filter(l=>l.s&&l.t);
  const vec={};links.forEach(l=>{(vec[l.s.id]||=new Set).add(l.t.id);(vec[l.t.id]||=new Set).add(l.s.id)});
  const LEN={relacion:230,deriva:200,contiene:70,compartido:160,enlace:180,etiqueta:120,automatiza:90};
  // Estrellas de fondo y polvo de nebulosa (fijos por sesión).
  const R0=rnd('estrellas');const estrellas=Array.from({length:420},()=>({x:(R0()-.5)*2600,y:(R0()-.5)*2600,z:(R0()-.5)*2600,b:R0(),f:R0()*6.28}));
  const polvo=[];for(const n of nodes)if(n.tipo!=='proyecto'){const r=rnd('p'+n.id);for(let i=0;i<(n.tipo==='tema'?5:2);i++)polvo.push({n,dx:(r()-.5)*70,dy:(r()-.5)*70,dz:(r()-.5)*70,s:24+r()*46})}
  let W,H,dpr,cam={yaw:.6,pitch:-.25,dist:1150,cx:0,cy:0,cz:0,tx:0,ty:0,tz:0},alpha=1,hover=null,drag=null,moved=false,t0=performance.now();
  const size=()=>{dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr};size();addEventListener('resize',size);
  if(W<600){cam.dist=820;st.dist0=820}
  function tick(){
    const act=nodes;
    for(let i=0;i<act.length;i++)for(let j=i+1;j<act.length;j++){const a=act[i],b=act[j];let dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,d2=dx*dx+dy*dy+dz*dz||.01;if(d2>900000)continue;const f=(a.tipo==='proyecto'&&b.tipo==='proyecto'?42000:a.p===b.p?900:2600)/d2*alpha,d=Math.sqrt(d2);dx/=d;dy/=d;dz/=d;a.vx-=dx*f;a.vy-=dy*f;a.vz-=dz*f;b.vx+=dx*f;b.vy+=dy*f;b.vz+=dz*f}
    for(const l of links){const dx=l.t.x-l.s.x,dy=l.t.y-l.s.y,dz=l.t.z-l.s.z,d=Math.hypot(dx,dy,dz)||.01,f=(d-LEN[l.tipo])*(l.tipo==='contiene'?.09:.025)*alpha;l.s.vx+=dx/d*f;l.s.vy+=dy/d*f;l.s.vz+=dz/d*f;l.t.vx-=dx/d*f;l.t.vy-=dy/d*f;l.t.vz-=dz/d*f}
    for(const n of act){n.vx-=n.x*.0016*alpha;n.vy-=n.y*.0016*alpha;n.vz-=n.z*.0016*alpha;n.vx*=.8;n.vy*=.8;n.vz*=.8;n.x+=n.vx;n.y+=n.vy;n.z+=n.vz}
    alpha=Math.max(alpha*.993,.015);
  }
  // Proyección en perspectiva con cámara orbital.
  function proj(x,y,z){x-=cam.cx;y-=cam.cy;z-=cam.cz;const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
    let X=x*cy-z*sy,Z=x*sy+z*cy;let Y=y*cp-Z*sp;Z=y*sp+Z*cp;const zc=Z+cam.dist;if(zc<20)return null;const k=Math.min(W,H)*.9/zc;return{x:W/2+X*k,y:H/2+Y*k,k,z:zc}}
  function draw(now){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    const tt=(now-t0)/1000,q=N3.q.toLowerCase(),foco=hover?new Set([hover.id,...(vec[hover.id]||[])]):null,solo=N3.solo;
    ctx.globalCompositeOperation='lighter';
    for(const e of estrellas){const p=proj(e.x+cam.cx,e.y+cam.cy,e.z+cam.cz);if(!p)continue;const a=.25+.55*e.b*(.6+.4*Math.sin(tt*1.3+e.f));ctx.fillStyle='rgba(200,210,255,'+a.toFixed(3)+')';const s=Math.max(.4,1.4*e.b*p.k*1.6);ctx.fillRect(p.x,p.y,s,s)}
    // Nubes: polvo de color alrededor de temas y gran halo por proyecto.
    for(const n of nodes){if(n.tipo!=='proyecto')continue;const p=proj(n.x,n.y,n.z);if(!p)continue;const dim=solo&&solo!==n.id;const R=(170+((vec[n.id]?.size)||0)*9)*p.k;
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,R);g.addColorStop(0,hex(n.col,dim?.05:.30));g.addColorStop(.5,hex(n.col,dim?.02:.10));g.addColorStop(1,hex(n.col,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,R,0,7);ctx.fill()}
    for(const d of polvo){const n=d.n,p=proj(n.x+d.dx,n.y+d.dy,n.z+d.dz);if(!p)continue;const dim=solo&&solo!==n.p;const R=d.s*p.k;const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,R);g.addColorStop(0,hex(n.col,dim?.015:.11));g.addColorStop(1,hex(n.col,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,R,0,7);ctx.fill()}
    // Vínculos como filamentos luminosos.
    for(const l of links){const a=proj(l.s.x,l.s.y,l.s.z),b=proj(l.t.x,l.t.y,l.t.z);if(!a||!b)continue;const dim=(foco&&!(foco.has(l.s.id)&&foco.has(l.t.id)))||(solo&&l.s.p!==solo&&l.t.p!==solo);
      const fog=Math.max(.15,Math.min(1,1400/((a.z+b.z)/2)));const c=l.tipo==='deriva'?'#ff9a5c':l.tipo==='compartido'?'#b59bff':l.tipo==='enlace'?'#8fd3ff':l.tipo==='etiqueta'?'#7ef0c2':l.s.col;
      ctx.strokeStyle=hex(c,(dim?.04:l.tipo==='contiene'?.22:.5)*fog);ctx.lineWidth=(l.tipo==='contiene'?.8:1.4)*Math.max(.6,(a.k+b.k)/2*1.4);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
    // Estrellas (nodos) de atrás hacia adelante.
    const vistos=nodes.map(n=>({n,p:proj(n.x,n.y,n.z)})).filter(o=>o.p).sort((a,b)=>b.p.z-a.p.z);
    for(const {n,p} of vistos){const hit=q&&(n.nombre||'').toLowerCase().includes(q),dim=(foco&&!foco.has(n.id))||(q&&!hit)||(solo&&n.p!==solo);
      const fog=Math.max(.25,Math.min(1,1300/p.z)),r=Math.max(1.2,n.r*p.k*1.5),pulse=n.tipo==='proyecto'?1+.08*Math.sin(tt*1.6+n.x):1;
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*5*pulse);g.addColorStop(0,hex(hit?'#ffffff':n.col,(dim?.08:.85)*fog));g.addColorStop(.25,hex(n.col,(dim?.04:.35)*fog));g.addColorStop(1,hex(n.col,0));
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,r*5*pulse,0,7);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,'+((dim?.25:.95)*fog).toFixed(3)+')';ctx.beginPath();ctx.arc(p.x,p.y,Math.max(.8,r*.55),0,7);ctx.fill();
      if(n.tipo==='automatizacion'){ctx.strokeStyle=hex('#ffb86b',.8*fog);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(p.x,p.y-r*2);ctx.lineTo(p.x+r*2,p.y);ctx.lineTo(p.x,p.y+r*2);ctx.lineTo(p.x-r*2,p.y);ctx.closePath();ctx.stroke()}}
    ctx.globalCompositeOperation='source-over';
    for(const {n,p} of vistos){const hit=q&&(n.nombre||'').toLowerCase().includes(q);if(!(n.tipo==='proyecto'||n===hover||hit||(n.tipo==='tema'&&p.k>1.05)))continue;if(solo&&n.p!==solo&&n!==hover)continue;
      ctx.font=(n.tipo==='proyecto'?'700 '+Math.round(12+p.k*4)+'px':'500 11.5px')+' system-ui,-apple-system,sans-serif';ctx.textAlign='center';ctx.fillStyle=n.tipo==='proyecto'?'#ffffff':'#cfd5ff';ctx.shadowColor=n.col;ctx.shadowBlur=12;ctx.fillText(n.nombre,p.x,p.y+Math.max(14,n.r*p.k*4));ctx.shadowBlur=0}
  }
  function hex(c,a){if(c.startsWith('#')&&c.length===7){const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);return'rgba('+r+','+g+','+b+','+Math.max(0,a).toFixed(3)+')'}return c}
  function loop(now){if(!st.run||!document.body.contains(cv))return;tick();if(N3.rot&&!drag)cam.yaw+=.0016;cam.cx+=(cam.tx-cam.cx)*.08;cam.cy+=(cam.ty-cam.cy)*.08;cam.cz+=(cam.tz-cam.cz)*.08;draw(now);requestAnimationFrame(loop)}
  requestAnimationFrame(loop);
  const pick=(mx,my)=>{let best=null,bd=1e9;for(const n of nodes){const p=proj(n.x,n.y,n.z);if(!p)continue;const d=Math.hypot(p.x-mx,p.y-my);const rr=Math.max(8,n.r*p.k*3);if(d<rr&&p.z<bd){bd=p.z;best=n}}return best};
  const pts=new Map();let pinch=null;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const r=cv.getBoundingClientRect();pts.set(e.pointerId,[e.clientX-r.left,e.clientY-r.top]);moved=false;
    if(pts.size===2){const[a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),dist:cam.dist};drag=null;return}
    drag={x:e.clientX,y:e.clientY,n:pick(e.clientX-r.left,e.clientY-r.top)}});
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;if(pts.has(e.pointerId))pts.set(e.pointerId,[mx,my]);
    if(pinch&&pts.size===2){const[a,b]=[...pts.values()];cam.dist=Math.min(3000,Math.max(150,pinch.dist*pinch.d/Math.hypot(a[0]-b[0],a[1]-b[1])));moved=true;return}
    if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;cam.yaw+=dx*.006;cam.pitch=Math.max(-1.45,Math.min(1.45,cam.pitch+dy*.006));drag.x=e.clientX;drag.y=e.clientY;return}
    hover=pick(mx,my);cv.style.cursor=hover?'pointer':'grab';
    if(hover){tip.style.display='block';tip.style.left=Math.min(mx+14,W-290)+'px';tip.style.top=(my+12)+'px';tip.innerHTML='<b>'+esc(hover.nombre)+'</b><br><span class="c-note">'+(hover.tipo==='proyecto'?esc(hover.resumen||''):hover.tipo==='etiqueta'?'Etiqueta':hover.tipo==='automatizacion'?'Automatización':esc(nombre(hover.proyecto))+' › '+esc(hover.ruta))+'</span>'}else tip.style.display='none'});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;const d=drag;drag=null;
    if(d&&!moved&&d.n){const n=d.n;if(n.tipo==='etiqueta')return go({vista:'pendientes',fe:n.nombre.slice(1),festado:'todos'});if(n.tipo==='automatizacion')return go({vista:'automatizaciones'});
      go(n.tipo==='proyecto'?{vista:'proyecto',id:n.id,sec:'contexto'}:{vista:'proyecto',id:n.proyecto,sec:'contexto',ir:n.ruta})}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();cam.dist=Math.min(3000,Math.max(150,cam.dist*Math.exp(e.deltaY*.0012)))},{passive:false});
  cv.addEventListener('dblclick',e=>{const r=cv.getBoundingClientRect(),n=pick(e.clientX-r.left,e.clientY-r.top);if(n){cam.tx=n.x;cam.ty=n.y;cam.tz=n.z;cam.dist=Math.max(260,cam.dist*.6)}});
  st.reset=()=>{cam.tx=cam.ty=cam.tz=0;cam.dist=st.dist0||1150};N3.reset=st.reset;
}

// ---------------------------------------------------------------- Buscador rápido (Cmd+K)
const K={sel:0,res:[]};
function abrirK(){$('#ovk').classList.add('on');const q=$('#kq');q.value='';q.focus();buscarK('')}
function cerrarOv(){document.querySelectorAll('.c-ov').forEach(o=>o.classList.remove('on'))}
function buscarK(q){
  const t=q.trim().toLowerCase();
  const items=[...ids.map(i=>({tipo:'proyecto',p:i,n:nombre(i),x:D.proyectos[i].resumen})),...D.buscable.filter(b=>b.r).map(b=>({tipo:'tema',p:b.p,r:b.r,n:b.n,x:b.x})),...D.etiquetas.map(e=>({tipo:'etiqueta',n:'#'+e.tag,x:e.donde.slice(0,4).join(' · ')}))];
  const score=it=>{if(!t)return it.tipo==='proyecto'?2:it.tipo==='tema'?1:0;const n=(it.n||'').toLowerCase(),r=(it.r||'').toLowerCase(),x=(it.x||'').toLowerCase();return n.startsWith(t)?6:n.includes(t)?5:r.includes(t)?4:x.includes(t)?2:0};
  K.res=items.map(it=>[score(it),it]).filter(([s])=>s>0).sort((a,b)=>b[0]-a[0]).slice(0,30).map(([,it])=>it);K.sel=0;pintarK(t);
}
function pintarK(t){
  const res=$('#kres');
  res.innerHTML=K.res.map((it,i)=>{let snip=it.x||'';if(t&&snip.toLowerCase().includes(t)){const j=snip.toLowerCase().indexOf(t);snip=(j>40?'…':'')+snip.slice(Math.max(0,j-40),j+80)}
    return '<button type="button" data-ki="'+i+'" class="'+(i===K.sel?'on':'')+'"><b><em>'+it.tipo+'</em>'+esc(it.n)+'</b><small>'+(it.tipo==='tema'?esc(nombre(it.p))+' › '+esc(it.r)+' — ':'')+esc(snip)+'</small></button>'}).join('')||'<div class="c-empty">Sin resultados.</div>';
  res.querySelector('.on')?.scrollIntoView({block:'nearest'});
}
function elegirK(i){const it=K.res[i];if(!it)return;cerrarOv();
  if(it.tipo==='proyecto')go({vista:'proyecto',id:it.p,sec:'contexto'});else if(it.tipo==='tema')go({vista:'proyecto',id:it.p,sec:'contexto',ir:it.r});else{G.q=it.n;go({vista:'grafo'})}}

// ---------------------------------------------------------------- Historial de un tema
async function historial(ruta){
  const h=$('#hist');$('#ovh').classList.add('on');h.innerHTML='<h3>Historial · '+esc(ruta)+'</h3><p class="c-note">Cargando…</p>';
  try{const r=await fetch('/web/historial?id='+encodeURIComponent(S.id)+'&tema='+encodeURIComponent(ruta));const l=await r.json();if(!r.ok)throw new Error(l.error);
    h.innerHTML='<h3>Historial · '+esc(nombre(S.id))+' › '+esc(ruta)+'</h3>'+(l.length?'<ul class="c-list">'+l.map(c=>'<li data-sha="'+c.sha+'" data-ruta="'+esc(ruta)+'"><b>'+esc(c.autor)+'</b> · '+fecha(c.fecha)+'<span class="q">'+esc(c.mensaje.replace(/^\\[[^\\]]+\\]\\s*/,''))+'</span></li>').join('')+'</ul><div id="hv"></div>':'<p class="c-note">Sin versiones anteriores.</p>');
  }catch(e){h.innerHTML='<p class="c-note">No se pudo cargar: '+esc(e.message)+'</p>'}
}
async function version(sha,ruta){const r=await fetch('/web/historial?id='+encodeURIComponent(S.id)+'&tema='+encodeURIComponent(ruta)+'&sha='+sha);const j=await r.json();$('#hv').innerHTML='<pre>'+esc(j.texto||j.error)+'</pre>';$('#hv').scrollIntoView({behavior:'smooth',block:'nearest'})}

// ---------------------------------------------------------------- Eventos
document.addEventListener('click',e=>{
  if(e.target.classList.contains('c-ov')){cerrarOv();return}
  if(e.target.closest('label')&&e.target.matches('input'))return;
  const t=e.target.closest('[data-v],[data-p],[data-s],[data-copy],[data-t],[data-h],[data-k],[data-ki],[data-tag],[data-fe],[data-sha],[data-esc],[data-tl],[data-share],[data-gmodo],[data-nsolo],#play,#xgo,#igo,#acc-go');if(!t)return;e.preventDefault();e.stopPropagation();
  if(t.dataset.gmodo){G.modo=t.dataset.gmodo;return render()}
  if(t.dataset.nsolo){N3.solo=N3.solo===t.dataset.nsolo?null:t.dataset.nsolo;return render()}
  if(t.id==='xgo')return descargar();if(t.id==='igo')return hacerImport();if(t.id==='acc-go')return guardarAcceso(t.dataset.id);
  if(t.dataset.share)return compartir(t.dataset.share);
  if(t.dataset.esc)return go({esc:t.dataset.esc,tlsel:null});
  if(t.dataset.tl)return go({tlsel:S.tlsel===t.dataset.tl?null:t.dataset.tl});
  if(t.id==='play')return animar();
  if(t.dataset.copy!==undefined){navigator.clipboard.writeText(t.dataset.copy);const o=t.textContent;t.textContent='Copiado';setTimeout(()=>t.textContent=o,1200);return}
  if(t.dataset.k!==undefined)return abrirK();
  if(t.dataset.ki!==undefined)return elegirK(+t.dataset.ki);
  if(t.dataset.h!==undefined)return historial(t.dataset.h);
  if(t.dataset.sha)return version(t.dataset.sha,t.dataset.ruta);
  if(t.dataset.tag!==undefined){G.q='#'+t.dataset.tag;return go({vista:'grafo'})}
  if(t.dataset.fe!==undefined)return go({vista:'pendientes',fe:t.dataset.fe});
  if(t.dataset.v)go({vista:t.dataset.v});
  else if(t.dataset.p)go({vista:'proyecto',id:t.dataset.p,sec:'contexto',ir:t.dataset.t||null});
  else if(t.dataset.s)go({sec:t.dataset.s});
  else if(t.dataset.t)irA(t.dataset.t)});
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();return abrirK()}
  if(e.key==='Escape'){if(N3.reset&&S.vista==='grafo'&&G.modo==='3d')N3.reset();return cerrarOv()}
  if(!$('#ovk').classList.contains('on'))return;
  if(e.key==='ArrowDown'){e.preventDefault();K.sel=Math.min(K.res.length-1,K.sel+1);pintarK($('#kq').value.trim().toLowerCase())}
  if(e.key==='ArrowUp'){e.preventDefault();K.sel=Math.max(0,K.sel-1);pintarK($('#kq').value.trim().toLowerCase())}
  if(e.key==='Enter'){e.preventDefault();elegirK(K.sel)}});
document.addEventListener('input',e=>{const id=e.target.id;if(id==='gq')G.q=e.target.value;if(id==='nq')N3.q=e.target.value;if(id==='kq')buscarK(e.target.value);if(id==='tl'){G.t=+e.target.value;$('#tlv').textContent=fecha(G.t)}});
document.addEventListener('change',e=>{const id=e.target.id,v=e.target.value;
  if(e.target.dataset.exp){e.target.checked?S.expSel.add(e.target.dataset.exp):S.expSel.delete(e.target.dataset.exp);return}
  if(id==='selp')go({id:v,sec:'contexto'});if(id==='fp')go({fp:v});if(id==='fa')go({fa:v});if(id==='fr')go({fr:v});if(id==='festado')go({festado:v});if(id==='fv')go({fv:e.target.checked});
  if(id==='nr'){N3.rot=e.target.checked;return}
  if(['nt','ns','ng'].includes(id)){N3.temas=$('#nt').checked;N3.subs=$('#ns').checked;N3.tags=$('#ng').checked;setTimeout(render,20);return}
  if(['gt','gs','gg','ge'].includes(id)){G.temas=$('#gt').checked;G.subs=$('#gs').checked;G.tags=$('#gg').checked;G.enl=$('#ge').checked;setTimeout(render,20)}});
const h=location.hash.slice(1);if(VISTAS.some(v=>v[0]===h))S.vista=h;
render();
</script></body></html>`;
}
