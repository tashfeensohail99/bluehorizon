// Production static server for the built site (used by Railway / any Node host).
// Serves dist/ on $PORT, falls back to dist/404.html. No shell-var expansion
// needed — reads process.env.PORT directly, so it works everywhere.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import sirv from 'sirv';

const port = Number(process.env.PORT) || 4321;
const host = '0.0.0.0';

let notFound = '<!doctype html><title>404</title><h1>Not found</h1>';
try {
  notFound = readFileSync('dist/404.html', 'utf8');
} catch {}

const serve = sirv('dist', { etag: true, dev: false });

createServer((req, res) => {
  serve(req, res, () => {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(notFound);
  });
}).listen(port, host, () => {
  console.log(`Blue Horizon Glamping — serving dist/ on http://${host}:${port}`);
});
