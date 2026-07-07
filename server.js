/* Tiny local server for Trading Academy.
   Started by "Start Trading Academy.bat" — serves this folder on
   http://localhost:8123 and opens your browser. Being served over
   http is what lets the browser INSTALL the app (PWA). After the
   first install, the installed app runs from its offline cache and
   this server doesn't even need to be running. */
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 8123, ROOT = __dirname;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; } // no path escape
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

server.on('error', e => {
  if (e.code === 'EADDRINUSE') {
    // already running (previous launch) — just open the browser
    require('child_process').exec(`start "" http://localhost:${PORT}`);
    console.log('Trading Academy is already running — opened your browser.');
    setTimeout(() => process.exit(0), 1500);
  } else { console.error(e.message); }
});

// --lan mode (used by "Start Trading Academy (phone access).bat"):
// binds to all interfaces so phones/tablets on the same Wi-Fi can connect.
const LAN = process.argv.includes('--lan');
server.listen(PORT, LAN ? '0.0.0.0' : '127.0.0.1', () => {
  console.log('');
  console.log('  Trading Academy is running at  http://localhost:' + PORT);
  if (LAN) {
    const nets = require('os').networkInterfaces();
    const ips = [];
    Object.values(nets).forEach(list => (list || []).forEach(n => {
      if (n.family === 'IPv4' && !n.internal) ips.push(n.address);
    }));
    console.log('');
    console.log('  ON YOUR PHONE (same Wi-Fi), open:');
    ips.forEach(ip => console.log('     http://' + ip + ':' + PORT));
    console.log('  (If Windows asks about firewall access, click "Allow".)');
  } else {
    console.log('  To INSTALL as an app: look for the install icon in the address bar,');
    console.log('  or use the "Install as an app" button on the dashboard / settings.');
  }
  console.log('');
  console.log('  Keep this window open while using it.');
  require('child_process').exec(`start "" http://localhost:${PORT}`);
});
