import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const target = path.join(__dirname, '..', 'node_modules', '@tailwindcss', 'node', 'dist', 'index.js');
if (fs.existsSync(target)) {
  let content = fs.readFileSync(target, 'utf8');
  if (content.includes('s=new jt.default(o)')) {
    content = content.replace('s=new jt.default(o)', 's=new (jt.default?.default || jt.default)(o)');
    fs.writeFileSync(target, content, 'utf8');
    console.log('[Mehwar Build] Applied compatibility patch to @tailwindcss/node');
  }
}
