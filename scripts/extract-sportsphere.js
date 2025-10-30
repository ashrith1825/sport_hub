// scripts/extract-sportsphere.js
// Reads index.html for <script type="text/x-virtual-file" data-filename="..."> blocks
// and writes them to disk relative to the project root.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'index.html');

function ensureDirSync(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function extract() {
  if (!fs.existsSync(SOURCE)) {
    console.error('index.html not found at', SOURCE);
    process.exit(1);
  }
  const html = fs.readFileSync(SOURCE, 'utf8');

  const regex = /<script\s+type="text\/x-virtual-file"\s+data-filename="([^"]+)">([\s\S]*?)<\/script>/g;
  let match;
  let count = 0;

  while ((match = regex.exec(html)) !== null) {
    const rel = match[1].trim();
    const content = match[2].replace(/^\n/, '');
    const outPath = path.join(ROOT, rel);
    ensureDirSync(path.dirname(outPath));
    fs.writeFileSync(outPath, content, 'utf8');
    console.log('✔ wrote', rel);
    count++;
  }
  console.log(`\nDone. Wrote ${count} files.`);
}

extract();
