const http = require('http');
const fs = require('fs');
const path = require('path');

const { runMessyDemo } = require('./src/iterations/v0_messy');
const { runRefactoredDemo } = require('./src/iterations/v1_refactored');
const { runStrategyDemo } = require('./src/iterations/v2_strategy');
const { runPatternsDemo } = require('./src/iterations/v3_patterns');

const PORT = 3000;

function runAllIterationsAndCaptureOutput() {
  const originalLog = console.log;
  const lines = [];

  console.log = (...args) => {
    lines.push(args.map(String).join(' '));
  };

  try {
    lines.push('===== CLEAN KART REFACTORING JOURNEY =====');
    lines.push('');

    runMessyDemo();
    lines.push('');
    lines.push('------------------------------------------');
    lines.push('');

    runRefactoredDemo();
    lines.push('');
    lines.push('------------------------------------------');
    lines.push('');

    runStrategyDemo();
    lines.push('');
    lines.push('------------------------------------------');
    lines.push('');

    runPatternsDemo();
  } finally {
    console.log = originalLog;
  }

  return lines.join('\n');
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') return 'text/html; charset=utf-8';
  if (ext === '.js') return 'application/javascript; charset=utf-8';
  if (ext === '.css') return 'text/css; charset=utf-8';
  return 'text/plain; charset=utf-8';
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType(filePath) });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.url === '/api/run') {
    try {
      const output = runAllIterationsAndCaptureOutput();
      const payload = JSON.stringify({ output });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(payload);
    } catch (error) {
      const payload = JSON.stringify({ error: error.message });
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(payload);
    }
    return;
  }

  if (req.url === '/' || req.url === '/index.html') {
    serveFile(res, path.join(__dirname, 'web', 'index.html'));
    return;
  }

  if (req.url === '/app.js') {
    serveFile(res, path.join(__dirname, 'web', 'app.js'));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`CleanKart web app running at http://localhost:${PORT}`);
});
