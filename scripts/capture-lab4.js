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

const PORT = 4322;
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server listening on http://127.0.0.1:${PORT}`);
  const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  const targets = [
    {
      file: 'lab4_01_home.png',
      width: 430,
      height: 932,
      url: `http://127.0.0.1:${PORT}/`
    },
    {
      file: 'lab4_02_products.png',
      width: 430,
      height: 932,
      url: `http://127.0.0.1:${PORT}/products`
    },
    {
      file: 'lab4_03_category_slug.png',
      width: 430,
      height: 932,
      url: `http://127.0.0.1:${PORT}/category/classic-clog`
    },
    {
      file: 'lab4_04_product_detail.png',
      width: 430,
      height: 1100,
      url: `http://127.0.0.1:${PORT}/product/crocs-classic-clog-cam-noi-bat`
    },
    {
      file: 'lab4_05_blog.png',
      width: 430,
      height: 932,
      url: `http://127.0.0.1:${PORT}/bai_viet`
    },
    {
      file: 'lab4_06_cart.png',
      width: 430,
      height: 932,
      url: `http://127.0.0.1:${PORT}/cart`
    }
  ];

  for (const t of targets) {
    const outPath = path.join(outDir, t.file);
    console.log(`Capturing: ${t.url} -> ${t.file}`);
    spawnSync(chromeExe, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      `--window-size=${t.width},${t.height}`,
      `--screenshot=${outPath}`,
      '--virtual-time-budget=2000',
      t.url
    ]);
    if (fs.existsSync(outPath)) {
      console.log(`✓ Generated: ${t.file} (${fs.statSync(outPath).size} bytes)`);
    } else {
      console.log(`✗ Failed to generate: ${t.file}`);
    }
  }

  server.close(() => {
    console.log('Server closed. Done capturing screenshots!');
    process.exit(0);
  });
});
