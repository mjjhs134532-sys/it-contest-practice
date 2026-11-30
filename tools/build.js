// 打包：產生 server/（可部署到 PHP 主機）與 docs/（GitHub Pages 純前端版）
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const BL = path.join(__dirname, '..', 'node_modules', 'blockly');
const VER = require(BL + '/package.json').version;
const files = ['blockly_compressed.js', 'blocks_compressed.js', 'javascript_compressed.js', 'msg/zh-hant.js'];

const problems = fs.readFileSync(path.join(root, 'data/problems.json'), 'utf8');
const blocksJs = fs.readFileSync(path.join(root, 'src/blocks.js'), 'utf8');
const base = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8').replace('/*__BLOCKS__*/', () => blocksJs);
// 正式版不把題目（含解答）放進網頁，由 api.php 從受保護的 data 資料夾讀取；示範版沒有伺服器，所以內嵌
const html = base.replace('/*__PROBLEMS__*/[]', '[]');
const demoHtml = base.replace('/*__PROBLEMS__*/[]', () => JSON.stringify(JSON.parse(problems)));
const tags = (base) => files.map((f) => `<script src="${base}${f}"></script>`).join('\n');

const out = path.join(root, 'server');
fs.rmSync(out, { recursive: true, force: true });
fs.rmSync(path.join(root, 'docs'), { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'lib/blockly/msg'), { recursive: true });
fs.mkdirSync(path.join(out, 'data'), { recursive: true });
for (const f of files) fs.copyFileSync(path.join(BL, f), path.join(out, 'lib/blockly', f));
fs.cpSync(path.join(BL, 'media'), path.join(out, 'lib/blockly/media'), { recursive: true, filter: (f) => !f.endsWith('.mp3') });
fs.writeFileSync(path.join(out, 'index.html'), html.replace('<!--BLOCKLY_SCRIPTS-->', tags('lib/blockly/')));
fs.copyFileSync(path.join(root, 'src/api.php'), path.join(out, 'api.php'));
fs.copyFileSync(path.join(root, 'data/problems.json'), path.join(out, 'data/problems.json'));
fs.writeFileSync(path.join(out, 'data/.htaccess'), 'Require all denied\nDeny from all\n');
fs.copyFileSync(path.join(root, 'src/SERVER_README.md'), path.join(out, 'README.md'));
// GitHub Pages 版（純前端，資料存在瀏覽器）
const docs = path.join(root, 'docs');
fs.mkdirSync(docs, { recursive: true });
fs.cpSync(path.join(out, 'lib'), path.join(docs, 'lib'), { recursive: true });
fs.writeFileSync(path.join(docs, 'index.html'), demoHtml.replace('<!--BLOCKLY_SCRIPTS-->', tags('lib/blockly/')));
console.log('ok', VER);
