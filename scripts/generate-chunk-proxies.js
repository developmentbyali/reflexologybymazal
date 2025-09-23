#!/usr/bin/env node
// Generates per-chunk proxy files under .next/server that require the real chunk files
// This avoids patching the generated webpack runtime. Run this after `next build`.

const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const serverDir = path.join(projectRoot, '.next', 'server');
const chunksDir = path.join(serverDir, 'chunks');

if (!fs.existsSync(chunksDir)) {
  console.error('Chunks directory not found:', chunksDir);
  process.exit(0);
}

const files = fs.readdirSync(chunksDir).filter(f => f.endsWith('.js'));
if (!files.length) {
  console.log('No chunk files found in', chunksDir);
  process.exit(0);
}

for (const file of files) {
  const proxyPath = path.join(serverDir, file);
  const rel = './chunks/' + file;
  const content = `// Auto-generated proxy to chunk file\nmodule.exports = require('${rel}');\n`;
  let write = true;
  if (fs.existsSync(proxyPath)) {
    const existing = fs.readFileSync(proxyPath, 'utf8');
    if (existing === content) write = false;
  }
  if (write) {
    fs.writeFileSync(proxyPath, content, 'utf8');
    console.log('Wrote proxy:', proxyPath);
  }
}

console.log('Chunk proxy generation complete.');
