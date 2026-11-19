const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const distDir = path.join(__dirname, '..', 'dist', 'minishop', 'browser');
const outDir = path.join(__dirname, '..', 'screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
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
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fs.createReadStream(path.join(distDir, 'index.html')).pipe(res);
  }
});

const PORT = 5544;
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server started on http://127.0.0.1:${PORT}`);
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  const screenshots = [
    {
      name: '01_mobile_home_375.png',
      width: 375,
      height: 812,
      url: `http://127.0.0.1:${PORT}/`
    },
    {
      name: '02_mobile_home_430.png',
      width: 430,
      height: 932,
      url: `http://127.0.0.1:${PORT}/`
    },
    {
      name: '03_desktop_view.png',
      width: 1200,
      height: 800,
      url: `http://127.0.0.1:${PORT}/`
    }
  ];

  for (const shot of screenshots) {
    const targetFile = path.join(outDir, shot.name);
    console.log(`Capturing ${shot.name}...`);
    try {
      const cmd = `"${chromePath}" --headless --disable-gpu --screenshot="${targetFile}" --window-size=${shot.width},${shot.height} --virtual-time-budget=3000 ${shot.url}`;
      execSync(cmd, { stdio: 'inherit' });
      console.log(`✓ Saved ${targetFile}`);
    } catch (e) {
      console.error(`Failed to capture ${shot.name}:`, e.message);
    }
  }

  server.close(() => {
    console.log('Server stopped. All screenshots done!');
    process.exit(0);
  });
});

