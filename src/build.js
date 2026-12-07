// FAR学習帳のビルド: src/app.html に src/content/*.js を差し込み、公開用の index.html と sw.js を作る
// 使い方: node src/build.js（レポジトリのルートで実行）
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(__dirname, 'app.html'), 'utf8');
const dir = path.join(__dirname, 'content');
const files = fs.readdirSync(dir).filter(f => /^c\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
const blocks = files.map(f => '<script>\n"use strict";\n' + fs.readFileSync(path.join(dir, f), 'utf8') + '\n</script>').join('\n');
const main = ['main.js', 'story.js', 'mock.js', 'backup.js', 'actions.js'].map(f => fs.readFileSync(path.join(__dirname, 'js', f), 'utf8')).join('\n');
const html = src.replace('<!--CONTENT-->', () => blocks).replace('<!--MAIN-->', () => '<script>\n"use strict";\n' + main + '\n</script>');
fs.writeFileSync(path.join(root, 'index.html'), html);
// キャッシュ名に内容のハッシュを入れ、更新時に古いキャッシュを確実に捨てる
const hash = crypto.createHash('sha256').update(html)
  .update(fs.readFileSync(path.join(root, 'manifest.webmanifest')))
  .update(fs.readFileSync(path.join(root, 'mock', 'far-mock-sample.json'))).digest('hex').slice(0, 10);
const sw = fs.readFileSync(path.join(__dirname, 'sw.template.js'), 'utf8').replace('__VERSION__', hash);
fs.writeFileSync(path.join(root, 'sw.js'), sw);
console.log('built index.html (' + files.join(', ') + '), sw.js version ' + hash);
