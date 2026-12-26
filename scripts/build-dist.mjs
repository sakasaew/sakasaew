// Cloudflare Pages で配信するファイルだけを dist/ にコピーする（npm run build）。
// 除外リストに当たらないものは、すべて配信する。新しいページや画像は、追加の作業なしで載る。
// 配信したくないファイルやフォルダを足したときは、EXCLUDE に追加する。
import { createHash } from 'node:crypto';
import { cpSync, rmSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'dist';

// 配信しないもの（リポジトリ直下からの相対パス。/ 区切り）
const EXCLUDE = [
  /^dist$/,
  /^node_modules$/,
  /^scripts$/,
  /^docs$/,                    // 引き継ぎ資料など
  /^CLAUDE-SECURITY-/,         // セキュリティスキャンの結果
  /^package(-lock)?\.json$/,
  /^tailwind\.input\.css$/,    // tailwind.css の元。配信するのは tailwind.css
];

// どの階層でも配信しないもの: ドットで始まる名前（.claude/ .git/ など）と Markdown（CLAUDE.md・README.md など）
const isExcluded = (rel) => {
  const parts = rel.split('/');
  if (parts.some((p) => p.startsWith('.'))) return true;
  if (/\.md$/i.test(rel)) return true;
  if (/\.exe$/i.test(rel)) return true;
  return EXCLUDE.some((re) => re.test(rel));
};

const toRel = (p) => relative('.', p).split(sep).join('/');

rmSync(OUT, { recursive: true, force: true });
let files = 0;
for (const name of readdirSync('.')) {
  if (isExcluded(name)) continue;
  cpSync(name, join(OUT, name), {
    recursive: true,
    filter: (src) => {
      const rel = toRel(src);
      if (isExcluded(rel)) return false;
      if (statSync(src).isFile()) files++;
      return true;
    },
  });
}
// ブラウザに残った古い CSS が使われないように、読み込み先に中身から作った版番号を付ける。
// CSS の中身が変わったときだけ番号が変わる（手で上げる作業はない）。
const version = createHash('sha256').update(readFileSync(join(OUT, 'tailwind.css'))).digest('hex').slice(0, 8);
for (const name of readdirSync(OUT)) {
  if (!name.endsWith('.html')) continue;
  const path = join(OUT, name);
  const html = readFileSync(path, 'utf8');
  writeFileSync(path, html.replaceAll('href="tailwind.css"', `href="tailwind.css?v=${version}"`));
}

console.log(`${OUT}/ に ${files} ファイルをコピーしました`);
