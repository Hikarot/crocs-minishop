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

const PORT = 5050;
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server listening on http://127.0.0.1:${PORT}`);
  const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  const shots = [
    { name: 'lab2_01_all_12_products.png', url: `http://127.0.0.1:${PORT}/` },
    { name: 'lab2_02_search_cam.png', url: `http://127.0.0.1:${PORT}/?keyword=CAM` },
    { name: 'lab2_03_category_echo.png', url: `http://127.0.0.1:${PORT}/?category=2` },
    { name: 'lab2_04_sort_price_asc.png', url: `http://127.0.0.1:${PORT}/?sort=price-asc` },
    { name: 'lab2_05_empty_state.png', url: `http://127.0.0.1:${PORT}/?keyword=xyz999` },
    { name: 'lab2_06_out_of_stock.png', url: `http://127.0.0.1:${PORT}/?scroll=promo` }
  ];

  for (const s of shots) {
    const outPath = path.join(outDir, s.name);
    const tmpDir = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'chrome_lab2_' + Date.now() + '_' + Math.random().toString(36).substring(7));
    console.log(`Capturing ${s.name}...`);

    const args = [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      `--user-data-dir=${tmpDir}`,
      `--screenshot=${outPath}`,
      '--window-size=430,932',
      '--virtual-time-budget=2500',
      s.url
    ];

    spawnSync(chromeExe, args, { stdio: 'ignore' });

    if (fs.existsSync(outPath)) {
      const size = fs.statSync(outPath).size;
      console.log(`✓ ${s.name}: ${size} bytes`);
    } else {
      console.error(`✗ Failed to create ${s.name}`);
    }

    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch (e) {}
  }

  server.close(() => {
    console.log('All Lab 02 captures finished!');
    process.exit(0);
  });
});

