const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const distDir = path.join(__dirname, '..', 'dist', 'minishop', 'browser');
const outDir = path.join(__dirname, '..', 'screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
  const filePath = path.join(distDir, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(path.join(distDir, 'index.html')).pipe(res);
  }
});

const PORT = 5055;
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server listening on http://127.0.0.1:${PORT}`);
  const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpProfile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'edge_snap_prof_' + Date.now());

  const targets = [
    {
      file: '01_mobile_375px.png',
      width: 375,
      height: 812,
      url: `http://127.0.0.1:${PORT}/`
    },
    {
      file: '02_mobile_430px.png',
      width: 430,
      height: 932,
      url: `http://127.0.0.1:${PORT}/`
    },
    {
      file: '03_desktop_view.png',
      width: 1200,
      height: 850,
      url: `http://127.0.0.1:${PORT}/`
    }
  ];

  for (const t of targets) {
    const outPath = path.join(outDir, t.file);
    console.log(`Capturing ${t.file}...`);
    const args = [
      '--headless',
      '--disable-gpu',
      `--user-data-dir=${tmpProfile}`,
      `--screenshot=${outPath}`,
      `--window-size=${t.width},${t.height}`,
      '--virtual-time-budget=4000',
      t.url
    ];
    spawnSync(edgeExe, args, { stdio: 'inherit' });
    if (fs.existsSync(outPath)) {
      const stat = fs.statSync(outPath);
      console.log(`✓ Created ${t.file} (${stat.size} bytes)`);
    } else {
      console.error(`✗ Failed to create ${t.file}`);
    }
  }

  // Clean temp profile
  try {
    fs.rmSync(tmpProfile, { recursive: true, force: true });
  } catch (e) {}

  server.close(() => {
    console.log('Done capturing screenshots!');
    process.exit(0);
  });
});

