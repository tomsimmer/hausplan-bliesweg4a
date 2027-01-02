// Erzeugt hausplan.ics mit der Export-Logik der App (buildIcsFile) und den Live-Daten aus Firestore.
// Aufruf: node tools/export-ics.mjs <Zieldatei>   (braucht puppeteer-core und ein installiertes Chrome)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.resolve(process.argv[2] || 'hausplan.ics');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };

const server = http.createServer(async (req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(ROOT, rel === '/' ? 'index.html' : rel);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  args: ['--no-sandbox'],
  env: { ...process.env, TZ: 'Europe/Berlin' }
});
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load', timeout: 60000 });
  const result = await page.evaluate(async () => {
    // Erst exportieren, wenn die App den Stand vom Server übernommen hat; sonst Abbruch.
    const col = db.collection(DOC_PATH.col);
    const main = await col.doc(DOC_PATH.doc).get({ source: 'server' });
    if (!main.exists || !Array.isArray(main.data().parties)) throw new Error('Keine Hausplan-Daten in Firestore');
    await col.doc(DOC_PATH.doc + '-winterdienst-2026-2027').get({ source: 'server' });
    const want = main.data().parties.map(p => p.id).sort().join();
    for (let i = 0; parties.map(p => p.id).sort().join() !== want; i++) {
      if (i > 50) throw new Error('App hat die Live-Daten nicht übernommen');
      await new Promise(r => setTimeout(r, 200));
    }
    await new Promise(r => setTimeout(r, 2000));
    document.getElementById('icsPartySelect').value = '';
    const range = { from: todayIso(), to: `${lastIcsYear()}-12-31` };
    return { ics: buildIcsFile('all', range), count: buildIcsEvents('all', range).length, range };
  });
  if (!result.count) throw new Error('Export enthält keine Termine');
  await writeFile(target, result.ics);
  console.log(`${result.count} Termine, ${result.range.from} bis ${result.range.to}`);
} finally {
  await browser.close();
  server.close();
}
