// Issue/MR references in Markdown become tracker links: node test/ref-url.test.mjs
import fs from 'fs';
const src = fs.readFileSync(new URL('../src/core/10-core.js', import.meta.url), 'utf8');
const fn = src.slice(src.indexOf('function refUrl'), src.indexOf('const REF_RE'));
// The body is this repo's own source file, never external input.
const refUrl = new Function(fn + '; return refUrl;')();
const gl = 'https://gitlab.example.com/acme/platform/auth-service/-/work_items/36';
const cases = [
  ['#12', gl, 'https://gitlab.example.com/acme/platform/auth-service/-/issues/12'],
  ['!7', gl, 'https://gitlab.example.com/acme/platform/auth-service/-/merge_requests/7'],
  ['billing#69', gl, 'https://gitlab.example.com/acme/platform/billing/-/issues/69'],
  ['acme/web!1439', gl, 'https://gitlab.example.com/acme/web/-/merge_requests/1439'],
  ['#5', 'https://github.com/apoc/omp-desktop/issues/1', 'https://github.com/apoc/omp-desktop/issues/5'],
  ['o/r#5', 'https://github.com/apoc/omp-desktop/pull/1', 'https://github.com/o/r/issues/5'],
  ['!5', 'https://github.com/apoc/omp-desktop/pull/1', null],
  ['#5', 'https://linear.app/x/issue/A-1', null],
];
let bad = 0; for (const [r, b, want] of cases) { const got = refUrl(r, b); if (got !== want) { bad++; console.log('FAIL', r, got, want); } }
console.log(bad ? bad + ' failed' : cases.length + '/' + cases.length + ' ok');
if (bad) process.exit(1);
