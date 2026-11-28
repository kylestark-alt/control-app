// Exportar e importar datos de control: todo, por proyecto, por fechas o por temas/etiquetas relacionados.
// Formato JSON autocontenido (importable en otra instancia) o Markdown en .tar.gz para leer fuera de control.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { headings, parseTags } from './store.js';

const run = promisify(execFile);
const SECS = ['contexto', 'pendientes', 'decisiones', 'changelog'];
const leer = (f, d = '') => fs.readFile(f, 'utf8').catch(() => d);
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

// Recorta un contexto a los temas cuyo título contiene `tema` o que llevan la etiqueta `etiqueta`.
function recortar(doc, { tema, etiqueta }) {
  const hs = headings(doc);
  if (!hs.length) return doc;
  const keep = [doc.slice(0, hs[0].start)];
  hs.forEach((h, i) => {
    if (h.nivel !== 2) return;
    let end = doc.length;
    for (let j = i + 1; j < hs.length; j++) if (hs[j].nivel === 2) { end = hs[j].start; break; }
    const bloque = doc.slice(h.start, end);
    const ok = (tema && norm(bloque).includes(norm(tema))) || (etiqueta && parseTags(bloque).includes(norm(etiqueta).replace(/^#/, '')));
    if (ok) keep.push(bloque);
  });
  return keep.join('');
}

export async function exportar(store, { vis, proyectos, desde, hasta, etiqueta, tema, relacionados, publicUrl }) {
  const idx = await store.index();
  const visibles = Object.keys(idx.proyectos).filter(id => vis(id));
  const { temas } = await store.analisis();
  let sel = proyectos?.length ? proyectos.filter(id => visibles.includes(id)) : [...visibles];

  if (etiqueta || tema) {
    const conTema = new Set(temas.filter(t => vis(t.proyecto) && (
      (etiqueta && t.tags.includes(norm(etiqueta).replace(/^#/, ''))) ||
      (tema && (norm(t.titulo).includes(norm(tema)) || norm(t.texto).includes(norm(tema))))
    )).map(t => t.proyecto));
    sel = sel.filter(id => conTema.has(id));
  }
  if (desde || hasta) {
    const activos = new Set((await store.eventos({ desde, hasta, max: 1e6, vis })).map(e => e.id).filter(Boolean));
    if (!proyectos?.length) sel = sel.filter(id => activos.has(id));
  }
  if (relacionados) {
    const extra = new Set(sel);
    for (const id of sel) {
      const m = idx.proyectos[id];
      for (const r of m.relacionados || []) extra.add(r);
      if (m.deriva_de) extra.add(m.deriva_de);
      for (const [k, x] of Object.entries(idx.proyectos)) if (x.deriva_de === id) extra.add(k);
      for (const t of temas) if (t.proyecto === id) for (const l of t.links) extra.add(l.proyecto);
      for (const t of temas) if (t.links.some(l => l.proyecto === id)) extra.add(t.proyecto);
    }
    sel = [...extra].filter(id => idx.proyectos[id] && vis(id));
  }

  const out = {
    formato: 'control-export', version: 1, exportado: new Date().toISOString(), origen: publicUrl,
    filtros: { proyectos: proyectos || null, desde: desde || null, hasta: hasta || null, etiqueta: etiqueta || null, tema: tema || null, relacionados: !!relacionados },
    principal: vis.admin ? await leer(store.p('CONTEXTO.md')) : null,
    proyectos: {}, automatizaciones: {}, eventos: [], ejecuciones: [],
  };
  for (const id of sel) {
    const meta = { ...idx.proyectos[id] };
    if (!vis.admin) delete meta.acceso;
    meta.relacionados = (meta.relacionados || []).filter(r => sel.includes(r) || vis(r));
    const archivos = {};
    for (const s of SECS) archivos[s] = await leer(store.p('proyectos', id, `${s}.md`));
    if (etiqueta || tema) archivos.contexto = recortar(archivos.contexto, { tema, etiqueta });
    out.proyectos[id] = { meta, archivos };
  }
  const autos = await store.autos();
  for (const [aid, a] of Object.entries(autos)) if (a.proyecto ? sel.includes(a.proyecto) : (vis.admin && !proyectos?.length && !etiqueta && !tema)) out.automatizaciones[aid] = a;
  out.eventos = (await store.eventos({ desde, hasta, max: 1e6, vis })).filter(e => !e.id || sel.includes(e.id));
  out.ejecuciones = (await store.ejecuciones(null, 1e6)).filter(r => out.automatizaciones[r.auto] && (!desde || r.ts >= desde) && (!hasta || r.ts <= hasta)).reverse();
  out.resumen = { proyectos: sel.length, automatizaciones: Object.keys(out.automatizaciones).length, eventos: out.eventos.length, ejecuciones: out.ejecuciones.length };
  return out;
}

// Markdown legible (.tar.gz): una carpeta por proyecto + README e índice.
export async function aTarGz(data) {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'control-exp-'));
  const raiz = path.join(tmp, 'control-export');
  await fs.mkdir(raiz, { recursive: true });
  const lineas = [`# Exportación de control`, ``, `Fecha: ${data.exportado}`, `Origen: ${data.origen}`, `Filtros: ${JSON.stringify(data.filtros)}`, ``, `## Proyectos`];
  for (const [id, p] of Object.entries(data.proyectos)) {
    await fs.mkdir(path.join(raiz, 'proyectos', id), { recursive: true });
    for (const [s, t] of Object.entries(p.archivos)) if (t) await fs.writeFile(path.join(raiz, 'proyectos', id, `${s}.md`), t);
    await fs.writeFile(path.join(raiz, 'proyectos', id, 'ficha.json'), JSON.stringify(p.meta, null, 2));
    lineas.push(`- [${p.meta.nombre}](proyectos/${id}/contexto.md) — ${p.meta.resumen}`);
  }
  if (data.principal) await fs.writeFile(path.join(raiz, 'CONTEXTO.md'), data.principal);
  await fs.writeFile(path.join(raiz, 'automatizaciones.json'), JSON.stringify(data.automatizaciones, null, 2));
  await fs.writeFile(path.join(raiz, 'eventos.jsonl'), data.eventos.map(e => JSON.stringify(e)).join('\n'));
  await fs.writeFile(path.join(raiz, 'control-export.json'), JSON.stringify(data));
  await fs.writeFile(path.join(raiz, 'README.md'), lineas.join('\n') + '\n\nPara importar en otra instancia de control usa control-export.json.\n');
  const archivo = path.join(tmp, 'control-export.tar.gz');
  await run('tar', ['-czf', archivo, '-C', tmp, 'control-export']);
  const buf = await fs.readFile(archivo);
  await fs.rm(tmp, { recursive: true, force: true });
  return buf;
}

// Importa un control-export.json. modo: omitir (no toca proyectos existentes) | reemplazar | renombrar (agrega sufijo).
export async function importar(store, data, { modo = 'omitir', autor = 'importacion', acceso } = {}) {
  if (data?.formato !== 'control-export') throw new Error('No es un archivo control-export.json');
  return store.serial(async () => {
    const idx = await store.index();
    const mapa = {}, hecho = { creados: [], reemplazados: [], omitidos: [], renombrados: {} };
    for (const id of Object.keys(data.proyectos || {})) {
      if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(id)) continue;
      let destino = id;
      if (idx.proyectos[id]) {
        if (modo === 'omitir') { hecho.omitidos.push(id); continue; }
        if (modo === 'renombrar') { let n = 2; while (idx.proyectos[`${id}-${n}`]) n++; destino = `${id}-${n}`; hecho.renombrados[id] = destino; }
        else hecho.reemplazados.push(id);
      } else hecho.creados.push(id);
      mapa[id] = destino;
    }
    for (const [id, destino] of Object.entries(mapa)) {
      const p = data.proyectos[id];
      await fs.mkdir(store.p('proyectos', destino), { recursive: true });
      for (const s of SECS) await fs.writeFile(store.p('proyectos', destino, `${s}.md`), p.archivos?.[s] || '');
      const meta = { ...p.meta };
      meta.relacionados = (meta.relacionados || []).map(r => mapa[r] || r).filter(r => idx.proyectos[r] || Object.values(mapa).includes(r));
      if (meta.deriva_de) meta.deriva_de = mapa[meta.deriva_de] || (idx.proyectos[meta.deriva_de] ? meta.deriva_de : undefined);
      if (acceso) meta.acceso = acceso;
      meta.importado = { de: data.origen, el: new Date().toISOString() };
      idx.proyectos[destino] = meta;
    }
    await fs.writeFile(store.p('index.json'), JSON.stringify(idx, null, 2) + '\n');
    const autos = await store.autos();
    let nAutos = 0;
    for (const [aid, a] of Object.entries(data.automatizaciones || {})) {
      if (autos[aid] && modo === 'omitir') continue;
      autos[aid] = { ...a, proyecto: a.proyecto ? mapa[a.proyecto] || a.proyecto : a.proyecto };
      nAutos++;
    }
    await fs.writeFile(store.p('automatizaciones.json'), JSON.stringify(autos, null, 2) + '\n');
    const evs = (data.eventos || []).filter(e => !e.id || mapa[e.id]).map(e => JSON.stringify({ ...e, id: e.id ? mapa[e.id] : null, importado: true }));
    if (evs.length) await fs.appendFile(store.p('eventos.jsonl'), evs.join('\n') + '\n');
    const runs = (data.ejecuciones || []).filter(r => autos[r.auto]).map(r => JSON.stringify(r));
    if (runs.length) await fs.appendFile(store.p('ejecuciones.jsonl'), runs.join('\n') + '\n');
    await store.anotar({ autor, nota: `Importación desde ${data.origen || 'archivo'}: ${hecho.creados.length} nuevos, ${hecho.reemplazados.length} reemplazados, ${Object.keys(hecho.renombrados).length} renombrados, ${hecho.omitidos.length} omitidos` });
    await store.commit(autor, `[importacion] ${Object.keys(mapa).length} proyectos`);
    return { ok: true, ...hecho, automatizaciones: nAutos, eventos: evs.length, ejecuciones: runs.length };
  });
}
