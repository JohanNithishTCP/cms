/**
 * Injects custom-ui.js into public/admin/index.html.
 * Runs after `tinacms build` / `tinacms dev` generates the admin HTML.
 * Idempotent — safe to call multiple times.
 */
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const adminHtml = join(__dirname, '../public/admin/index.html');
const SCRIPT_TAG = '  <script src="/admin/custom-ui.js"></script>\n';

let html;
try {
  html = readFileSync(adminHtml, 'utf8');
} catch {
  console.warn('⚠  public/admin/index.html not found — skipping injection.');
  process.exit(0);
}

if (html.includes('custom-ui.js')) {
  console.log('✓  custom-ui.js already present in admin HTML');
} else {
  html = html.replace('</body>', SCRIPT_TAG + '</body>');
  writeFileSync(adminHtml, html, 'utf8');
  console.log('✓  Injected custom-ui.js into public/admin/index.html');
}
