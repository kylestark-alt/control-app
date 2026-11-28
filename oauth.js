// OAuth 2.1 para clientes MCP + sesión web, delegando la identidad en auth.interfaz.digital (Google).
// Contrato de auth: /start (PKCE S256, client público) → callback?code&state → POST /exchange → {email, provider,...}.
// control emite sus propios tokens (access 1 h, refresh rotativo 30 d) y los guarda como hash.
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';

const ACCESS_TTL = 60 * 60 * 1000;
const REFRESH_TTL = 30 * 24 * 60 * 60 * 1000;
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000;
const PENDING_TTL = 10 * 60 * 1000;
const CODE_TTL = 2 * 60 * 1000;

const rnd = (n = 32) => crypto.randomBytes(n).toString('base64url');
const sha = s => crypto.createHash('sha256').update(s).digest('base64url');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function createAuth({ publicUrl, authUrl, allowed, admins, estadoDir, legacyMcpToken, webPassword, marca = { principal: 'pure', producto: 'control' } }) {
  const file = path.join(estadoDir, 'oauth.json');
  let db = { clients: {}, access: {}, refresh: {}, sessions: {} };
  const pending = new Map();   // state → solicitud en curso (MCP o web)
  const consents = new Map();  // token → solicitud autorizada esperando "Autorizar"
  const codes = new Map();     // hash(code) → código de control para el cliente MCP
  let saveTimer = null;

  const load = async () => { try { db = { ...db, ...JSON.parse(await fs.readFile(file, 'utf8')) }; } catch { /* primera vez */ } };
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => fs.writeFile(file, JSON.stringify(db), { mode: 0o600 }).catch(e => console.error('oauth save:', e.message)), 300); };
  const prune = () => {
    const now = Date.now();
    for (const m of [pending, consents, codes]) for (const [k, v] of m) if (v.exp < now) m.delete(k);
    for (const k of ['access', 'refresh', 'sessions']) for (const [h, v] of Object.entries(db[k])) if (v.exp < now) delete db[k][h];
  };
  setInterval(() => { prune(); save(); }, 10 * 60 * 1000).unref();

  const FWU = 'https://framework.interfaz.digital/assets';
  const page = (res, status, title, body) => res.status(status).type('html')
    .set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline' https://framework.interfaz.digital; font-src https://framework.interfaz.digital data:; img-src data:; form-action 'self'; frame-ancestors 'none'")
    .send(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(title)} · ${esc(marca.producto)}</title>
<link rel="stylesheet" href="${FWU}/ix-saas-shell.css"><link rel="stylesheet" href="${FWU}/ix-theme.css"><link rel="stylesheet" href="${FWU}/ix-motion.css">
<style>
body{min-height:100svh;display:grid;place-items:center;padding:24px;background:radial-gradient(1200px 600px at 10% -10%,color-mix(in srgb,#4e66ff 14%,transparent),transparent 60%),radial-gradient(900px 500px at 110% 110%,color-mix(in srgb,#e0782f 12%,transparent),transparent 60%),var(--ix-bg,#f4f2ec)}
.c-login{width:min(440px,100%);padding:34px 32px 28px;border:1px solid var(--ix-line,#e3e0d6);border-radius:28px;background:var(--ix-surface,#fff);box-shadow:0 30px 80px -40px rgba(17,20,18,.35)}
.c-login .ix-wordmark{display:inline-flex;align-items:baseline;gap:10px;margin-bottom:26px;text-decoration:none;color:inherit}
.c-login h1{margin:0 0 8px;font-size:28px;letter-spacing:-.02em;line-height:1.1}.c-login p{margin:0 0 20px;color:var(--ix-muted,#6e746f);font-size:15px;line-height:1.5}
.c-g{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;height:52px;border-radius:999px;border:1px solid var(--ix-line,#e3e0d6);background:var(--ix-surface,#fff);color:var(--ix-ink,#111412);font:inherit;font-weight:700;font-size:15.5px;text-decoration:none;cursor:pointer;transition:transform .12s,box-shadow .12s}
.c-g:hover{transform:translateY(-1px);box-shadow:0 10px 24px -14px rgba(17,20,18,.45)}.c-g svg{width:20px;height:20px}
.c-p{background:#111412;color:#fff;border-color:#111412}.c-row{display:flex;gap:10px}.c-row>*{flex:1}
.c-foot{margin-top:22px;padding-top:16px;border-top:1px solid var(--ix-line,#e3e0d6);display:flex;justify-content:space-between;gap:10px;font-size:12.5px;color:var(--ix-muted,#6e746f)}.c-foot a{color:inherit}
.c-pill{display:inline-block;font-size:12px;font-weight:700;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,#4e66ff 12%,transparent);color:#4e66ff;margin-bottom:14px}
code{background:color-mix(in srgb,#4e66ff 10%,transparent);padding:.1rem .4rem;border-radius:.3rem}
</style></head><body class="ix-shell"><main class="c-login ix-enter"><a class="ix-wordmark" href="/"><span class="ix-wordmark-main">${esc(marca.principal)}<b>.</b></span><span class="ix-wordmark-product">${esc(marca.producto)}</span></a>
<h1>${esc(title)}</h1>${body}<div class="c-foot"><span>Memoria de proyectos para IA</span><span>Acceso con auth.interfaz.digital</span></div></main></body></html>`);
  const G_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

  // Paso 1 común: mandar a auth.interfaz.digital con PKCE propio.
  function toAuth(res, client, redirectPath, extra) {
    prune();
    const state = rnd(24), verifier = rnd(48);
    pending.set(state, { ...extra, verifier, client, redirectPath, exp: Date.now() + PENDING_TTL });
    const u = new URL('/start', authUrl);
    u.searchParams.set('client', client);
    u.searchParams.set('redirect_uri', publicUrl + redirectPath);
    u.searchParams.set('code_challenge', sha(verifier));
    u.searchParams.set('state', state);
    res.redirect(302, u.toString());
  }

  // Paso 2 común: validar state, canjear y aplicar la lista de correos.
  async function fromAuth(req, redirectPath) {
    const state = String(req.query.state || '');
    const rec = pending.get(state);
    pending.delete(state);
    if (!rec || rec.exp < Date.now() || rec.redirectPath !== redirectPath) return { error: 'Sesión expirada. Vuelve a iniciar desde tu aplicación.' };
    if (!req.query.code) return { error: 'auth.interfaz.digital no confirmó el inicio de sesión.' };
    let ident;
    try {
      const r = await fetch(new URL('/exchange', authUrl), {
        method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ client: rec.client, code: String(req.query.code), code_verifier: rec.verifier }),
        signal: AbortSignal.timeout(25000),
      });
      if (!r.ok) return { error: 'No se pudo verificar el inicio de sesión. Inténtalo de nuevo.' };
      ident = await r.json();
    } catch { return { error: 'auth.interfaz.digital no respondió. Inténtalo en un momento.' }; }
    const email = String(ident.email || '').trim().toLowerCase();
    if (ident.provider !== 'google') return { error: 'Solo se permite entrar con Google.' };
    if (!allowed.includes(email)) { console.error(`[auth] rechazado: ${email}`); return { error: `La cuenta ${email} no está autorizada en control.` }; }
    return { rec, email, name: ident.name || email };
  }

  const router = express.Router();
  router.use(express.urlencoded({ extended: false, limit: '20kb' }));

  // ---- Metadatos (RFC 9728 / RFC 8414)
  const prm = (req, res) => res.json({ resource: `${publicUrl}/mcp`, authorization_servers: [publicUrl], scopes_supported: ['control'], bearer_methods_supported: ['header'], resource_name: 'Pure · control' });
  router.get('/.well-known/oauth-protected-resource', prm);
  router.get('/.well-known/oauth-protected-resource/mcp', prm);
  router.get('/.well-known/oauth-authorization-server', (req, res) => res.json({
    issuer: publicUrl, authorization_endpoint: `${publicUrl}/oauth/authorize`, token_endpoint: `${publicUrl}/oauth/token`,
    registration_endpoint: `${publicUrl}/oauth/register`, revocation_endpoint: `${publicUrl}/oauth/revoke`,
    response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'],
    code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'], scopes_supported: ['control'],
  }));

  // ---- Registro dinámico de clientes (RFC 7591)
  router.post('/oauth/register', express.json({ limit: '20kb' }), (req, res) => {
    const uris = Array.isArray(req.body?.redirect_uris) ? req.body.redirect_uris.map(String) : [];
    const ok = uris.length && uris.length <= 10 && uris.every(u => { try { const x = new URL(u); return x.protocol === 'https:' || (x.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(x.hostname)) || /^[a-z][a-z0-9.+-]*:$/.test(x.protocol) && !['http:', 'javascript:', 'data:', 'file:'].includes(x.protocol); } catch { return false; } });
    if (!ok) return res.status(400).json({ error: 'invalid_redirect_uri' });
    if (Object.keys(db.clients).length > 500) return res.status(429).json({ error: 'too_many_clients' });
    const client_id = 'c_' + rnd(16);
    const client_name = String(req.body.client_name || 'Cliente MCP').slice(0, 80);
    db.clients[client_id] = { redirect_uris: uris, client_name, creado: new Date().toISOString() };
    save();
    res.status(201).json({ client_id, client_name, redirect_uris: uris, grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none', client_id_issued_at: Math.floor(Date.now() / 1000) });
  });

  // ---- Autorización para clientes MCP
  router.get('/oauth/authorize', (req, res) => {
    const q = req.query;
    const client = db.clients[q.client_id];
    if (!client) return page(res, 400, 'Cliente desconocido', '<p>Vuelve a conectar el conector desde tu aplicación.</p>');
    if (!client.redirect_uris.includes(String(q.redirect_uri))) return page(res, 400, 'Redirección no válida', '<p>La aplicación no registró esa dirección de regreso.</p>');
    const back = (err) => { const u = new URL(String(q.redirect_uri)); u.searchParams.set('error', err); if (q.state) u.searchParams.set('state', String(q.state)); return res.redirect(302, u.toString()); };
    if (q.response_type !== 'code') return back('unsupported_response_type');
    if (q.code_challenge_method !== 'S256' || !/^[A-Za-z0-9_-]{43,128}$/.test(String(q.code_challenge || ''))) return back('invalid_request');
    toAuth(res, 'pl-control', '/oauth/interfaz/callback', { mcp: { client_id: String(q.client_id), redirect_uri: String(q.redirect_uri), state: q.state ? String(q.state) : null, challenge: String(q.code_challenge) } });
  });

  router.get('/oauth/interfaz/callback', async (req, res) => {
    const r = await fromAuth(req, '/oauth/interfaz/callback');
    if (r.error) return page(res, 403, 'Acceso denegado', `<p>${esc(r.error)}</p>`);
    const token = rnd(24);
    consents.set(token, { mcp: r.rec.mcp, email: r.email, exp: Date.now() + PENDING_TTL });
    const c = db.clients[r.rec.mcp.client_id];
    let host = ''; try { host = new URL(r.rec.mcp.redirect_uri).host; } catch { /* validado antes */ }
    page(res, 200, 'Autorizar acceso a Control', `<p><b>${esc(c?.client_name || 'Una aplicación')}</b> <small>(nombre declarado por la aplicación)</small> quiere leer y escribir en la memoria de proyectos como <b>${esc(r.email)}</b>.</p><p style="font-size:13px">Volverá a <code>${esc(host)}</code></p><form method="post" action="/oauth/consent" class="c-row"><input type="hidden" name="token" value="${esc(token)}"><button class="c-g" name="d" value="no">Cancelar</button><button class="c-g c-p" name="d" value="si">Autorizar</button></form>`);
  });

  router.post('/oauth/consent', (req, res) => {
    const rec = consents.get(String(req.body.token || ''));
    consents.delete(String(req.body.token || ''));
    if (!rec || rec.exp < Date.now()) return page(res, 400, 'Sesión expirada', '<p>Vuelve a conectar desde tu aplicación.</p>');
    const u = new URL(rec.mcp.redirect_uri);
    if (rec.mcp.state) u.searchParams.set('state', rec.mcp.state);
    if (req.body.d !== 'si') { u.searchParams.set('error', 'access_denied'); return res.redirect(302, u.toString()); }
    const code = rnd(32);
    codes.set(sha(code), { ...rec.mcp, email: rec.email, exp: Date.now() + CODE_TTL });
    u.searchParams.set('code', code);
    res.redirect(302, u.toString());
  });

  // ---- Tokens
  function emitir(client_id, email) {
    const access = 'ca_' + rnd(32), refresh = 'cr_' + rnd(32);
    db.access[sha(access)] = { client_id, email, exp: Date.now() + ACCESS_TTL };
    db.refresh[sha(refresh)] = { client_id, email, exp: Date.now() + REFRESH_TTL };
    save();
    return { access_token: access, token_type: 'Bearer', expires_in: ACCESS_TTL / 1000, refresh_token: refresh, scope: 'control' };
  }
  router.post('/oauth/token', express.json({ limit: '20kb' }), (req, res) => {
    const b = req.body || {};
    res.set('Cache-Control', 'no-store');
    const fail = (e, s = 400) => res.status(s).json({ error: e });
    if (b.grant_type === 'authorization_code') {
      const h = sha(String(b.code || ''));
      const c = codes.get(h);
      codes.delete(h);
      if (!c || c.exp < Date.now()) return fail('invalid_grant');
      if (c.client_id !== b.client_id || c.redirect_uri !== b.redirect_uri) return fail('invalid_grant');
      if (sha(String(b.code_verifier || '')) !== c.challenge) return fail('invalid_grant');
      return res.json(emitir(c.client_id, c.email));
    }
    if (b.grant_type === 'refresh_token') {
      const h = sha(String(b.refresh_token || ''));
      const r = db.refresh[h];
      if (!r || r.exp < Date.now() || (b.client_id && b.client_id !== r.client_id)) return fail('invalid_grant');
      if (!allowed.includes(r.email)) { delete db.refresh[h]; save(); return fail('invalid_grant'); }
      delete db.refresh[h]; // rotación: cada refresh se usa una sola vez
      return res.json(emitir(r.client_id, r.email));
    }
    fail('unsupported_grant_type');
  });
  router.post('/oauth/revoke', express.json({ limit: '20kb' }), (req, res) => {
    const h = sha(String(req.body?.token || ''));
    delete db.access[h]; delete db.refresh[h]; save();
    res.status(200).end();
  });

  // Identidad de una petición MCP: token OAuth de control o, como respaldo, el token fijo.
  function mcpIdentity(req, pathToken) {
    const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
    if (pathToken !== undefined) return safeEq(pathToken, legacyMcpToken) ? { email: null, via: 'token' } : null;
    const bearer = (req.get('authorization') || '').replace(/^Bearer\s+/i, '');
    if (!bearer) return null;
    if (safeEq(bearer, legacyMcpToken)) return { email: null, via: 'token' };
    const a = db.access[sha(bearer)];
    if (!a || a.exp < Date.now() || !allowed.includes(a.email)) return null;
    return { email: a.email, via: 'oauth', admin: admins.includes(a.email) };
  }
  const challenge = res => res.status(401).set('WWW-Authenticate', `Bearer resource_metadata="${publicUrl}/.well-known/oauth-protected-resource"`).json({ error: 'unauthorized' });

  // ---- Biblioteca web
  router.get('/login', (req, res) => {
    if (req.query.ir === 'google') return toAuth(res, 'pl-control-web', '/auth/callback', { web: true });
    page(res, 200, 'Entra a tu memoria de proyectos', '<span class="c-pill">Solo cuentas autorizadas</span><p>Tus proyectos, temas, pendientes y automatizaciones en un solo lugar, compartidos con Claude, ChatGPT y cualquier IA que conectes.</p><a class="c-g" href="/login?ir=google">' + G_ICON + 'Continuar con Google</a><p style="margin:14px 0 0;font-size:13px;text-align:center"><a href="/respaldo" style="color:inherit">Acceso de respaldo con contraseña</a></p>');
  });
  router.get('/auth/callback', async (req, res) => {
    const r = await fromAuth(req, '/auth/callback');
    if (r.error) return page(res, 403, 'Acceso denegado', `<p>${esc(r.error)}</p><a class="c-g" href="/login">Volver a intentar</a>`);
    nuevaSesion(res, r.email, 'google');
    res.redirect(302, '/');
  });
  router.get('/respaldo', (req, res) => {
    const [type, val] = (req.get('authorization') || '').split(' ');
    if (type === 'Basic') {
      const [u, ...p] = Buffer.from(val || '', 'base64').toString().split(':');
      const x = Buffer.from(p.join(':')), y = Buffer.from(webPassword);
      if (u === 'control' && x.length === y.length && crypto.timingSafeEqual(x, y)) { nuevaSesion(res, 'respaldo', 'password'); return res.redirect(302, '/'); }
    }
    res.set('WWW-Authenticate', 'Basic realm="control", charset="UTF-8"').status(401).send('Acceso restringido');
  });
  router.get('/logout', (req, res) => {
    const sid = leerCookie(req);
    if (sid) { delete db.sessions[sha(sid)]; save(); }
    res.set('Set-Cookie', 'cs=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax').redirect(302, '/login');
  });
  function nuevaSesion(res, email, via) {
    const sid = rnd(32);
    db.sessions[sha(sid)] = { email, via, exp: Date.now() + SESSION_TTL };
    save();
    res.set('Set-Cookie', `cs=${sid}; Path=/; Max-Age=${SESSION_TTL / 1000}; HttpOnly; Secure; SameSite=Lax`);
  }
  const leerCookie = req => (req.get('cookie') || '').split(';').map(s => s.trim()).find(s => s.startsWith('cs='))?.slice(3);
  function webIdentity(req) {
    const sid = leerCookie(req);
    const s = sid && db.sessions[sha(sid)];
    if (!s || s.exp < Date.now()) return null;
    if (s.via === 'google' && !allowed.includes(s.email)) return null;
    return { email: s.email, via: s.via };
  }

  return { load, router, mcpIdentity, challenge, webIdentity };
}
