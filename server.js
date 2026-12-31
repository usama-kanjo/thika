// تشغيل: node server.js  ثم وجّه Cloudflare Tunnel إلى http://localhost:3000
const http = require('http'), fs = require('fs'), path = require('path');
const file = path.join(__dirname, 'votes.json');
const allowed = ['style:numbers','style:tags','style:both','idea:yes','idea:no'];
const votes = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {};
http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/vote') {
    let body = '';
    req.on('data', d => { body += d; if (body.length > 50) req.destroy(); });
    req.on('end', () => {
      if (!allowed.includes(body)) { res.writeHead(400); return res.end(); }
      votes[body] = (votes[body] || 0) + 1;
      fs.writeFileSync(file, JSON.stringify(votes));
      res.end('ok');
    });
  } else if (req.url === '/' || req.url.startsWith('/?')) {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    fs.createReadStream(path.join(__dirname, 'index.html')).pipe(res);
  } else { res.writeHead(404); res.end(); }
}).listen(3000);
