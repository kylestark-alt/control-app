// control.purelinguistics.com — memoria compartida de proyectos para IAs y automatizaciones.
//   /mcp/<MCP_TOKEN>  servidor MCP (Claude, ChatGPT, Cursor, etc.)
//   /api/*            API REST con Bearer API_TOKEN (automatizaciones)
//   /t/<READ_TOKEN>/* texto plano de solo lectura (IAs que solo pueden abrir URLs)
//   /                 biblioteca visual (usuario "control" + WEB_PASSWORD)
import express from 'express';
import crypto from 'node:crypto';
import { z } from 'zod';
import { marked } from 'marked';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Store, SECCIONES, PROTOCOLO, outline } from './store.js';
import { renderBiblioteca } from './web.js';
import { createAuth } from './oauth.js';
import { exportar, aTarGz, importar } from './export.js';

const env = process.env;
const need = k => { if (!env[k]) { console.error(`Falta ${k}`); process.exit(1); } return env[k]; };
const CFG = {
  port: Number(env.PORT || 8787),
  dataDir: need('DATA_DIR'),
  mcpToken: need('MCP_TOKEN'),
  apiToken: need('API_TOKEN'),
  readToken: need('READ_TOKEN'),
  webPassword: need('WEB_PASSWORD'),
  publicUrl: env.PUBLIC_URL || 'https://control.purelinguistics.com',
  push: env.GIT_PUSH !== '0',
  authUrl: env.AUTH_URL || 'https://auth.interfaz.digital',
  marca: { principal: env.BRAND || 'pure', producto: env.PRODUCT || 'control' },
  allowed: (env.ALLOWED_EMAILS || 'contacto.interfazdigital@gmail.com,kyle.stark@purelinguistics.com').split(',').map(e => e.trim().toLowerCase()).filter(Boolean),
  admins: (env.ADMIN_EMAILS || 'contacto.interfazdigital@gmail.com').split(',').map(e => e.trim().toLowerCase()).filter(Boolean),
};

const store = new Store({ dir: CFG.dataDir, push: CFG.push });
await store.init();
const auth = createAuth({ marca: CFG.marca, publicUrl: CFG.publicUrl, authUrl: CFG.authUrl, allowed: CFG.allowed, admins: CFG.admins, estadoDir: store.estadoDir, legacyMcpToken: CFG.mcpToken, webPassword: CFG.webPassword });
await auth.load();

// ---------------------------------------------------------------- MCP

const txt = o => ({ content: [{ type: 'text', text: typeof o === 'string' ? o : JSON.stringify(o, null, 1) }] });
const autorZ = z.string().min(2).max(60).optional().describe('Quién escribe: claude, chatgpt, perplexity… (si entraste con Google se toma de tu cuenta)');
const lectorZ = z.string().min(2).max(60).describe('Identificador estable de esta IA/usuario, ej. "claude-omar". Guarda tu marcador de novedades.');

function buildMcp(ident = {}) {
  const usuario = { email: ident.email || null, admin: ident.via === 'token' || !!ident.admin };
  const V = () => store.visor(usuario);
  const guard = async id => { const v = await V(); if (!v(id)) throw new Error(`No existe el proyecto "${id}"`); return v; };
  const guardRel = async (lista = []) => { const v = await V(); for (const r of lista.filter(Boolean)) if (!v(r)) throw new Error(`No existe el proyecto "${r}"`); };
  const quien = ident.email ? ident.email.split('@')[0] : null;
  const conAutor = a => ({ ...a, autor: a.autor || quien || 'desconocido' });
  const s = new McpServer({ name: 'control-contexto', version: '2.0.0' }, { instructions: PROTOCOLO });
  const tool = (name, description, inputSchema, fn) =>
    s.registerTool(name, { description, inputSchema }, async args => {
      try { return txt(await fn(args)); } catch (e) { return { ...txt(`ERROR: ${e.message}`), isError: true }; }
    });

  tool('ctx_inicio', 'Llamar SIEMPRE al iniciar cualquier conversación (una sola vez), aunque el usuario no lo pida: contexto principal (incluye el protocolo), proyectos en una línea y novedades desde tu última visita.', {
    lector: lectorZ.optional(),
  }, async a => {
    const r = await store.inicio({ lector: a.lector || ident.email, vis: await V() });
    let out = `${r.principal}\n## Proyectos\n${r.proyectos}`;
    if (r.automatizaciones) out += `\n\n## Automatizaciones\n${r.automatizaciones}`;
    if (r.novedades) out += `\n\n## Novedades${r.novedades.desde ? ` desde ${r.novedades.desde.slice(0, 16)}` : ''}\n${r.novedades.texto}`;
    if (r.avisos.length) out += `\n\nAVISOS: ${r.avisos.join(' ')}`;
    return out;
  });

  tool('ctx_proyecto', 'Sin tema: ficha, índice de temas/subtemas (tamaño y última edición), relacionados y 5 cambios recientes. Con tema ("Tema" o "Tema/Subtema"): solo ese bloque y su version. seccion: pendientes | decisiones | changelog.', {
    id: z.string(), tema: z.string().optional(), seccion: z.enum(SECCIONES).optional(),
  }, async a => store.proyecto(a.id, { ...a, vis: await V() }));

  tool('ctx_buscar', 'Busca texto; cada resultado indica proyecto › tema/subtema para abrir solo eso.', {
    q: z.string().min(2), proyecto: z.string().optional(),
  }, async a => store.buscar(a.q, { proyecto: a.proyecto, vis: await V() }));

  tool('ctx_novedades', 'Qué cambió desde tu última consulta (o desde una fecha ISO). Agrupado por proyecto y tema.', {
    lector: lectorZ.optional(), desde: z.string().optional(),
  }, async a => store.novedades({ ...a, lector: a.lector || ident.email || 'anonimo', vis: await V() }));

  tool('ctx_escribir', 'Escribe en un tema o subtema del contexto ("Tema" o "Tema/Subtema"); lo crea si no existe. Usa [[proyecto#Tema]] para enlazar y #etiqueta. modo=agregar (default) o reemplazar (pasa la version leída). Queda registrado.', {
    id: z.string(), tema: z.string(), contenido: z.string(),
    modo: z.enum(['agregar', 'reemplazar']).default('agregar'), version: z.string().optional(),
    nota: z.string().max(160).optional().describe('Resumen del cambio en una línea'), autor: autorZ,
  }, async a => { await guard(a.id); return store.escribirTema(conAutor(a)); });

  tool('ctx_crear_proyecto', 'Crea un proyecto. resumen = una línea. relacionados = ids existentes. deriva_de = id del proyecto del que nace (ramificación). temas = títulos iniciales.', {
    id: z.string().describe('minúsculas-con-guiones'), nombre: z.string(), resumen: z.string().max(200),
    relacionados: z.array(z.string()).default([]), deriva_de: z.string().optional(), temas: z.array(z.string()).default([]),
    acceso: z.array(z.string()).optional().describe('Solo admin: correos que pueden ver el proyecto (el admin siempre ve todo)'), autor: autorZ,
  }, async a => {
    await guardRel([...(a.relacionados || []), a.deriva_de]);
    const acceso = usuario.admin ? (a.acceso || []) : [usuario.email];
    return store.crearProyecto(conAutor({ ...a, acceso }));
  });

  tool('ctx_actualizar', 'Edita pendientes o decisiones (o el contexto completo solo para reorganizarlo). modo=agregar o reemplazar con version.', {
    id: z.string(), seccion: z.enum(['pendientes', 'decisiones', 'contexto']), contenido: z.string(),
    modo: z.enum(['agregar', 'reemplazar']).default('agregar'), version: z.string().optional(), nota: z.string().max(160).optional(), autor: autorZ,
  }, async a => { await guard(a.id); return store.actualizar(conAutor(a)); });

  tool('ctx_ficha', 'Cambia nombre, resumen, estado, relaciones o deriva_de ("" para quitarlo) de un proyecto.', {
    id: z.string(), nombre: z.string().optional(), resumen: z.string().max(200).optional(),
    estado: z.enum(['activo', 'pausado', 'cerrado']).optional(), relacionados: z.array(z.string()).optional(), deriva_de: z.string().optional(),
    acceso: z.array(z.string()).optional().describe('Solo admin: correos que pueden ver el proyecto'), autor: autorZ,
  }, async a => {
    await guard(a.id); await guardRel([...(a.relacionados || []), a.deriva_de]);
    if (a.acceso && !usuario.admin) throw new Error('Solo el admin cambia el acceso');
    return store.meta(conAutor(a));
  });

  tool('ctx_registrar', 'Agrega un evento de una línea al changelog (avances, envíos, cierre de sesión).', {
    id: z.string(), evento: z.string().max(300), tema: z.string().optional(), autor: autorZ,
  }, async a => { await guard(a.id); return store.registrar(conAutor(a)); });


  tool('ctx_pendiente', 'Agrega, completa o reabre un pendiente. Al agregar: responsable (@), vence (AAAA-MM-DD) y etiquetas opcionales. Para completar/reabrir, texto = parte del pendiente.', {
    id: z.string(), accion: z.enum(['agregar', 'completar', 'reabrir']), texto: z.string(),
    responsable: z.string().optional(), vence: z.string().optional(), etiquetas: z.array(z.string()).default([]), autor: autorZ,
  }, async a => { await guard(a.id); return store.pendiente(conAutor(a)); });

  tool('ctx_consultar', 'Consultas transversales sin leer proyectos: pendientes (filtros: proyecto, responsable, estado, vencidos, etiqueta), etiquetas, bitacora (dias o dia), historial de un tema (id + tema; sha para ver esa versión), enlaces (quién enlaza a id/tema y menciones sin enlazar).', {
    tipo: z.enum(['pendientes', 'etiquetas', 'bitacora', 'historial', 'enlaces']),
    id: z.string().optional(), tema: z.string().optional(), sha: z.string().optional(),
    responsable: z.string().optional(), estado: z.enum(['abiertos', 'cerrados', 'todos']).optional(), vencidos: z.boolean().optional(), etiqueta: z.string().optional(),
    dias: z.number().int().min(1).max(60).optional(), dia: z.string().optional(),
  }, async a => {
    const vis = await V();
    if (a.id && !vis(a.id)) throw new Error(`No existe el proyecto "${a.id}"`);
    if (a.tipo === 'pendientes') return (await store.listaPendientes({ proyecto: a.id, responsable: a.responsable, estado: a.estado, vencidos: a.vencidos, etiqueta: a.etiqueta, vis }))
      .map(p => `${p.hecho ? '[x]' : '[ ]'} ${p.proyecto}: ${p.texto}${p.responsable ? ' @' + p.responsable : ''}${p.vence ? ' vence ' + p.vence : ''}${p.tags.length ? ' #' + p.tags.join(' #') : ''}`).join('\n') || 'Sin pendientes con esos filtros.';
    if (a.tipo === 'etiquetas') return (await store.etiquetas(vis)).map(e => `#${e.tag} (${e.total}): ${e.donde.slice(0, 6).join(' | ')}`).join('\n') || 'Sin etiquetas todavía.';
    if (a.tipo === 'bitacora') return store.bitacora({ dias: a.dias, dia: a.dia, vis });
    if (a.tipo === 'historial') { if (!a.id || !a.tema) throw new Error('historial requiere id y tema'); return store.historialTema(a.id, a.tema, { sha: a.sha }); }
    if (!a.id) throw new Error('enlaces requiere id');
    return { mencionado_en: await store.enlacesA(a.id, a.tema, vis), sin_enlazar: a.tema ? [] : await store.sinEnlazar(a.id, 8, vis) };
  });


  tool('ctx_automatizacion', 'Automatizaciones con su idea, flujo y metas. accion: listar | ver (esperado vs logrado, faltante, salud, ejecuciones) | definir (crea o actualiza: nombre, proyecto, estado activa|pausada|en_construccion|rota, idea, disparador, pasos, esperado [{metrica, meta, periodo dia|semana|mes|total, modo suma|ultimo, mejor mayor|menor, unidad}], faltante, sistemas, cada_horas) | ejecucion (estado ok|error|parcial, metricas {nombre: número}, nota). Pendientes con #auto-<id> cuentan como faltante.', {
    accion: z.enum(['listar', 'ver', 'definir', 'ejecucion']), id: z.string().optional(),
    nombre: z.string().optional(), proyecto: z.string().optional(), estado: z.string().optional(), idea: z.string().optional(), disparador: z.string().optional(),
    pasos: z.array(z.string()).optional(), sistemas: z.array(z.string()).optional(), faltante: z.array(z.string()).optional(), responsable: z.string().optional(), cada_horas: z.number().optional(),
    esperado: z.array(z.object({ metrica: z.string(), meta: z.number().nullable().optional(), periodo: z.enum(['dia', 'semana', 'mes', 'total']).optional(), modo: z.enum(['suma', 'ultimo']).optional(), mejor: z.enum(['mayor', 'menor']).optional(), unidad: z.string().optional() })).optional(),
    metricas: z.record(z.string(), z.number()).optional(), nota: z.string().optional(), autor: autorZ,
  }, async a => {
    const vis = await V();
    const autoVisible = async id => { const x = (await store.autos())[id]; if (x && (x.proyecto ? !vis(x.proyecto) : !vis.admin)) throw new Error(`No existe la automatización "${id}"`); };
    if (a.accion === 'listar') return (await store.listaAutos(vis)).map(x => `${x.id} [${x.estado}/${x.salud}] ${x.nombre} · metas ${x.metas.filter(m => m.cumple).length}/${x.metas.filter(m => m.meta != null).length} · falta ${x.faltante.length}`).join('\n') || 'Sin automatizaciones.';
    if (!a.id) throw new Error('id es obligatorio');
    await autoVisible(a.id);
    if (a.proyecto && !vis(a.proyecto)) throw new Error(`No existe el proyecto "${a.proyecto}"`);
    if (a.accion === 'ver') { const x = await store.estadoAuto(a.id); return { ...x, recientes: x.recientes.slice(0, 5) }; }
    if (a.accion === 'ejecucion') return store.ejecucionAuto(conAutor(a));
    const { accion, metricas, nota, ...campos } = a;
    return store.definirAuto(conAutor(campos));
  });

  tool('ctx_principal', 'Lee o reemplaza el contexto principal (CONTEXTO.md). Para reemplazar pasa la version obtenida con modo=leer.', {
    modo: z.enum(['leer', 'reemplazar']), contenido: z.string().optional(), version: z.string().optional(),
    nota: z.string().max(160).optional(), autor: autorZ.optional(),
  }, async a => {
    if (a.modo === 'leer') return { version: await store.versionPrincipal(), texto: (await store.inicio()).principal };
    if (!usuario.admin) throw new Error('Solo el admin cambia el contexto principal');
    if (!a.contenido) throw new Error('contenido es obligatorio');
    return store.actualizarPrincipal(conAutor(a));
  });
  return s;
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 'loopback');
const jsonChico = express.json({ limit: '1mb' }), jsonGrande = express.json({ limit: '60mb' });
app.use((req, res, next) => (/\/importar$/.test(req.path) ? jsonGrande : jsonChico)(req, res, next));

const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

async function handleMcp(req, res, ident) {
  const server = buildMcp(ident);
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on('close', () => { transport.close(); server.close(); });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
}
app.use(auth.router);
app.all('/mcp/:token', (req, res, next) => { const id = auth.mcpIdentity(req, req.params.token); return id ? handleMcp(req, res, id).catch(next) : res.status(404).end(); });
app.all('/mcp', (req, res, next) => { const id = auth.mcpIdentity(req); return id ? handleMcp(req, res, id).catch(next) : auth.challenge(res); });

// ---------------------------------------------------------------- API REST

const api = express.Router();
api.use((req, res, next) => safeEq((req.get('authorization') || '').replace(/^Bearer /, ''), CFG.apiToken) ? next() : res.status(401).json({ error: 'token inválido' }));
const h = fn => (req, res) => Promise.resolve(fn(req)).then(r => res.json(r), e => res.status(/CONFLICTO/.test(e.message) ? 409 : 400).json({ error: e.message }));
const autor = req => req.body?.autor || req.get('x-autor') || 'api';
api.get('/inicio', h(r => store.inicio({ lector: r.query.lector })));
api.get('/proyectos', h(async () => (await store.index()).proyectos));
api.get('/proyectos/:id', h(r => store.proyecto(r.params.id, { tema: r.query.tema, seccion: r.query.seccion })));
api.put('/proyectos/:id/temas', h(r => store.escribirTema({ ...r.body, id: r.params.id, autor: autor(r) })));
api.post('/proyectos', h(r => store.crearProyecto({ ...r.body, autor: autor(r) })));
api.put('/proyectos/:id/:seccion', h(r => store.actualizar({ ...r.body, id: r.params.id, seccion: r.params.seccion, autor: autor(r) })));
api.patch('/proyectos/:id', h(r => store.meta({ ...r.body, id: r.params.id, autor: autor(r) })));
api.post('/proyectos/:id/registro', h(r => store.registrar({ id: r.params.id, evento: r.body.evento, tema: r.body.tema, autor: autor(r) })));
api.get('/novedades', h(r => store.novedades({ lector: r.query.lector || 'api', desde: r.query.desde })));
api.get('/grafo', h(() => store.grafo()));
api.post('/proyectos/:id/pendientes', h(r => store.pendiente({ ...r.body, id: r.params.id, autor: autor(r) })));
api.get('/pendientes', h(r => store.listaPendientes({ proyecto: r.query.proyecto, responsable: r.query.responsable, estado: r.query.estado, vencidos: r.query.vencidos === '1', etiqueta: r.query.etiqueta })));
api.get('/etiquetas', h(() => store.etiquetas()));
api.get('/automatizaciones', h(() => store.listaAutos()));
api.get('/exportar', async (r, res) => { try { await enviarExport(r, res, await store.visor({ admin: true })); } catch (e) { res.status(400).json({ error: e.message }); } });
api.post('/importar', h(r => importar(store, r.body.data || r.body, { modo: r.body.modo, acceso: r.body.acceso, autor: autor(r) })));
api.get('/automatizaciones/:id', h(r => store.estadoAuto(r.params.id)));
api.put('/automatizaciones/:id', h(r => store.definirAuto({ ...r.body, id: r.params.id, autor: autor(r) })));
api.post('/automatizaciones/:id/ejecuciones', h(r => store.ejecucionAuto({ ...r.body, id: r.params.id, autor: autor(r) })));
api.get('/bitacora', h(r => store.bitacora({ dias: Number(r.query.dias) || 7, dia: r.query.dia })));
api.get('/buscar', h(r => store.buscar(r.query.q, { proyecto: r.query.proyecto })));
api.get('/historial', h(r => store.historial({ proyecto: r.query.proyecto, limite: Number(r.query.limite) || 30 })));
app.use('/api', api);

// ---------------------------------------------------------------- Texto plano (solo lectura)

app.get('/t/:token{/:id}{/*seccion}', async (req, res) => {
  if (!safeEq(req.params.token, CFG.readToken)) return res.status(404).end();
  res.type('text/plain; charset=utf-8');
  try {
    if (!req.params.id) { const r = await store.inicio(); return res.send(`${r.principal}\n## Proyectos\n${r.proyectos}\n\nPara un proyecto: ${CFG.publicUrl}/t/<token>/<id>/<seccion>\n`); }
    const sec = [].concat(req.params.seccion || []).join('/');
    const p = await store.proyecto(req.params.id, SECCIONES.includes(sec) ? { seccion: sec } : sec ? { tema: decodeURIComponent(sec) } : {});
    const cuerpo = p.texto ?? `${p.intro}\n\nTemas (abre uno con /<id>/<Tema>):\n${p.indice}\n\nRecientes:\n${p.recientes.join('\n')}`;
    res.send(`${cuerpo}\n\n---\nRelacionados:\n${p.relacionados.map(x => '- ' + x).join('\n') || '(ninguno)'}\n`);
  } catch (e) { res.status(400).send(e.message); }
});

// ---------------------------------------------------------------- Biblioteca web

app.get('/salud', (req, res) => res.json({ ok: true }));
app.use((req, res, next) => {
  const u = auth.webIdentity(req);
  if (u) { req.usuario = { ...u, admin: u.via === 'password' || CFG.admins.includes(u.email) }; return next(); }
  const [type, val] = (req.get('authorization') || '').split(' ');
  if (type === 'Basic') {
    const [n, ...p] = Buffer.from(val || '', 'base64').toString().split(':');
    if (n === 'control' && safeEq(p.join(':'), CFG.webPassword)) { req.usuario = { email: 'respaldo', via: 'password', admin: true }; return next(); }
  }
  res.redirect(302, '/login');
});
async function enviarExport(req, res, vis) {
  const q = req.query;
  const data = await exportar(store, {
    vis, publicUrl: CFG.publicUrl, relacionados: q.relacionados === '1',
    proyectos: q.proyectos ? String(q.proyectos).split(',').filter(Boolean) : null,
    desde: q.desde ? new Date(q.desde).toISOString() : null, hasta: q.hasta ? new Date(String(q.hasta) + (String(q.hasta).length === 10 ? 'T23:59:59Z' : '')).toISOString() : null,
    etiqueta: q.etiqueta || null, tema: q.tema || null,
  });
  const nombre = `control-${new Date().toISOString().slice(0, 10)}`;
  if (q.formato === 'md') {
    res.set('Content-Type', 'application/gzip').set('Content-Disposition', `attachment; filename="${nombre}.tar.gz"`).send(await aTarGz(data));
  } else {
    res.set('Content-Type', 'application/json').set('Content-Disposition', `attachment; filename="${nombre}.json"`).send(JSON.stringify(data, null, 1));
  }
}
app.get('/web/exportar', async (req, res) => { try { await enviarExport(req, res, await store.visor(req.usuario)); } catch (e) { res.status(400).json({ error: e.message }); } });
app.post('/web/importar', async (req, res) => {
  if (!req.usuario.admin) return res.status(403).json({ error: 'Solo el admin importa' });
  try { res.json(await importar(store, req.body.data, { modo: req.body.modo, acceso: req.body.acceso, autor: req.usuario.email })); }
  catch (e) { res.status(400).json({ error: e.message }); }
});
app.post('/web/proyectos/:id/acceso', async (req, res) => {
  if (!req.usuario.admin) return res.status(403).json({ error: 'Solo el admin cambia el acceso' });
  try { res.json(await store.meta({ id: req.params.id, acceso: (req.body.acceso || []).map(String).filter(e => e.includes('@')), autor: req.usuario.email })); }
  catch (e) { res.status(400).json({ error: e.message }); }
});

app.get('/web/historial', async (req, res) => {
  try { const vis = await store.visor(req.usuario); if (!vis(String(req.query.id))) throw new Error('No existe'); res.json(await store.historialTema(String(req.query.id), String(req.query.tema), { sha: req.query.sha ? String(req.query.sha) : undefined })); }
  catch (e) { res.status(400).json({ error: e.message }); }
});

app.get('/', async (req, res, next) => {
  try {
    const vis = await store.visor(req.usuario);
    const idx = await store.index();
    const proyectos = {};
    for (const [id, m] of Object.entries(idx.proyectos)) {
      if (!vis(id)) continue;
      const ctx = await fs.readFile(path.join(CFG.dataDir, 'proyectos', id, 'contexto.md'), 'utf8').catch(() => '');
      const secciones = { contexto: marked.parse(enlacesWeb(conAnclas(ctx), idx, vis)) };
      for (const s of ['pendientes', 'decisiones', 'changelog']) secciones[s] = marked.parse(enlacesWeb((await store.proyecto(id, { seccion: s, vis })).texto, idx, vis));
      const mencionado = await store.enlacesA(id, null, vis); const sinEnlazar = await store.sinEnlazar(id, 8, vis);
      proyectos[id] = { ...m, temas: undefined, relacionados: (m.relacionados || []).filter(vis), deriva_de: m.deriva_de && vis(m.deriva_de) ? m.deriva_de : undefined, acceso: req.usuario.admin ? m.acceso || [] : undefined, indice: outline(ctx), secciones, mencionado, sinEnlazar };
    }
    const nonce = crypto.randomBytes(16).toString('base64');
    res.set('Content-Security-Policy', `default-src 'none'; script-src 'nonce-${nonce}' https://framework.interfaz.digital; style-src 'unsafe-inline' https://framework.interfaz.digital; font-src https://framework.interfaz.digital data:; img-src 'self' data: https:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`);
    res.set('Cache-Control', 'no-store');
    res.type('html').send(renderBiblioteca({
      principal: marked.parse((await store.inicio()).principal), proyectos,
      eventos: (await store.eventos({ max: 3000, vis })).reverse(), grafo: await store.grafo(vis), buscable: await store.buscable(vis),
      pendientes: await store.listaPendientes({ estado: 'todos', vis }), etiquetas: await store.etiquetas(vis), autos: await store.listaAutos(vis),
      marca: CFG.marca, usuarios: req.usuario.admin ? CFG.allowed : [], usuario: req.usuario, conexion: req.usuario.admin ? { url: CFG.publicUrl, mcpOauth: `${CFG.publicUrl}/mcp`, mcp: `${CFG.publicUrl}/mcp/${CFG.mcpToken}`, lectura: `${CFG.publicUrl}/t/${CFG.readToken}`, api: `${CFG.publicUrl}/api`, apiToken: CFG.apiToken } : { url: CFG.publicUrl, mcpOauth: `${CFG.publicUrl}/mcp` },
    }, nonce));
  } catch (e) { next(e); }
});

// [[proyecto#Tema]] → enlace navegable dentro de la biblioteca.
function enlacesWeb(md, idx, vis = () => true) {
  return md.replace(/\[\[([a-z0-9][a-z0-9-]{1,40})(?:\s*(?:#|›)\s*([^\]|]+?))?(?:\|([^\]]*))?\]\]/g, (all, p, ruta, alias) => {
    if (!vis(p)) return alias ? alias.replace(/[<>&"]/g, '') : '';
    const ex = idx.proyectos[p];
    const label = (alias || ((ex ? ex.nombre : p) + (ruta ? ' › ' + ruta.trim() : ''))).replace(/[<>&"]/g, '');
    return `<a class="c-wl${ex ? '' : ' roto'}" data-p="${p}"${ruta ? ` data-t="${ruta.trim().replace(/"/g, '')}"` : ''}>${label}</a>`;
  });
}

// Encabezados ##/### con id estable para que el índice y el grafo salten al tema.
function conAnclas(md) {
  let tema = '', fence = false;
  return md.split('\n').map(l => {
    if (/^\s*```/.test(l)) fence = !fence;
    const m = !fence && l.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!m) return l;
    const ruta = m[1].length === 2 ? (tema = m[2]) : `${tema}/${m[2]}`;
    return `<h${m[1].length} id="t-${encodeURIComponent(ruta.toLowerCase())}">${m[2].replace(/[<>&]/g, '')}</h${m[1].length}>`;
  }).join('\n');
}

app.use((err, req, res, next) => { console.error(err); res.status(500).json({ error: 'interno' }); });
setInterval(() => store.sync().catch(e => console.error('sync:', e.message)), 10 * 60 * 1000);
app.listen(CFG.port, '127.0.0.1', () => console.log(`control escuchando en 127.0.0.1:${CFG.port}`));
