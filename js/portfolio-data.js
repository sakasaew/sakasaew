/* ============================================================
   ポートフォリオ データ
   新しい実績を追加する際はこのファイルのみ編集してください。
   ============================================================ */

const webItems = [
  {
    tag:   'Corporate Website',
    title: '株式会社山村書店コーポレートサイト',
    desc:  '（我が書店です）サイト設計／ディレクション／デザイン／CMS管理／CI制作／UX及びDX監修',
    url:   'https://www.yamamurabook.shop/',
  },
  {
    tag:   'Corporate Website',
    title: 'KUMADE株式会社コーポレートサイト',
    desc:  'サイト設計／ディレクション／デザイン／CMS管理／CI制作',
    url:   'https://kumade-kk.com/',
  },
  {
    tag:   'Corporate Website',
    title: '株式会社MEBAEコーポレートサイト',
    desc:  'サイト設計／ディレクション／デザイン／CMS管理／CI制作',
    url:   'https://mebae-re.com/',
  },
  {
    tag:   'LP',
    title: 'モレラ岐阜感染症対策LP',
    desc:  'ディレクション／デザイン／コーディング',
    url:   'https://malera-gifu.jp/covid19/',
  },
  {
    tag:   'LP',
    title: '弱酸性除菌水ステリパワーLP',
    desc:  'ディレクション／デザイン／マーケティング相談',
    url:   'https://tnd.co.jp/lp/stp/',
  },
  {
    tag:   'LP',
    title: '立体プランターポールポテトLP',
    desc:  'ディレクション／デザイン／マーケティング相談',
    url:   'https://paulpotato-jp.com/',
  },
  {
    tag:   'LP',
    title: 'トウモロコシBBQ専用炭マイスターLP',
    desc:  'ディレクション／デザイン／マーケティング相談',
    url:   'https://maister-bbq-jp.com/',
  },
  {
    tag:   'LP',
    title: 'アスリート向けジャケットモントリートLP',
    desc:  'ディレクション／デザイン／マーケティング相談',
    url:   'https://montreet-jp.com/',
  },
  {
    tag:   'Service Site',
    title: '伸整体院サービスサイト',
    desc:  'サイト設計／ディレクション／デザイン',
    url:   'https://www.shin-baki2.com/',
  },
];

// contain: true → object-contain（ロゴ・CI向き）、省略 → object-cover（写真向き）
// images[0] がサムネイル。複数枚の場合はライトボックスで全件表示
const graphicItems = [
  {
    tag:      'Pamphlet',
    title:    'むすび治療院',
    desc:     '名刺サイズ三つ折りパンフレットデザイン制作／ディレクション',
    url:      'https://musubi-motosu.com/',
    images:   [
      { src: 'images/musubi-pamphlet-01.webp', alt: 'むすび治療院 名刺サイズ三つ折りパンフレット（閉じた状態）' },
      { src: 'images/musubi-pamphlet-02.webp', alt: 'むすび治療院 名刺サイズ三つ折りパンフレット（開いた状態）' },
      { src: 'images/musubi-pamphlet-03.webp', alt: 'むすび治療院 名刺サイズ三つ折りパンフレット デザインデータ（表）' },
      { src: 'images/musubi-pamphlet-04.webp', alt: 'むすび治療院 名刺サイズ三つ折りパンフレット デザインデータ（裏）' },
    ],
  },
  {
    tag:      'Signage',
    title:    '株式会社田中工業所',
    desc:     '看板デザイン制作／ディレクション',
    note:     '養老鉄道からも見える、木戸工場にあります！',
    url:      'https://tanaka-kgs.co.jp/',
    images:   [
      { src: 'images/tanaka-kgs-signage.webp', alt: '株式会社田中工業所 看板' },
      { src: 'images/tanaka-kgs-signage-data.webp', alt: '株式会社田中工業所 看板デザインデータ' },
    ],
  },
  {
    tag:      'Business Card',
    title:    '株式会社田中工業所',
    desc:     '名刺デザイン制作／ディレクション／VI・ブランディング相談',
    url:      'https://tanaka-kgs.co.jp/',
    images:   [{ src: 'images/tanaka-kgs-namecard.webp', alt: '株式会社田中工業所 名刺' }],
  },
  {
    tag:      'Visual Identity / Business Card',
    title:    'Little Flower Coffee',
    desc:     '変形名刺デザイン制作／ディレクション／VI・ブランディング相談',
    url:      'https://www.instagram.com/littleflowercoffee/',
    images:   [{ src: 'images/littleflower-namecard.webp', alt: 'リトルフラワーコーヒー 変形名刺' }],
  },
  {
    tag:      'Pamphlet / Poster',
    title:    "Ruband'or リュバンドール 緑店",
    desc:     '三つ折パンフレット・ポスターデザイン制作／ディレクション／VI・ブランディング相談',
    url:      'https://www.instagram.com/datsumou_nagoya/',
    images:   [
      { src: 'images/rubandor-poster.webp',       alt: 'リュバンドール ポスター' },
      { src: 'images/rubandor-pamphlet-01.jpg',  alt: 'リュバンドール パンフレット 表' },
      { src: 'images/rubandor-pamphlet-02.jpg',  alt: 'リュバンドール パンフレット 中面' },
    ],
  },
  {
    tag:      'Banner',
    title:    '株式会社メイプルマーケット',
    desc:     'クラウドファンディング用画像デザイン制作／ディレクション',
    url:      'https://maple-market.com/',
    images:   [
      { src: 'images/Makuake_keyvisual.webp',         alt: 'Maple Market クラウドファンディング' },
      { src: 'images/Makuake_10-1024x500.jpg',       alt: 'Maple Market 商品ページ' },
      { src: 'images/Makuake_04-1024x500.jpg',       alt: 'Maple Market 商品ページ' },
      { src: 'images/Makuake_03-1024x416.jpg',       alt: 'Maple Market 商品ページ' },
      { src: 'images/Makuake_09-1024x500.jpg',       alt: 'Maple Market 商品ページ' },
      { src: 'images/Makuake_05-06-1024x999.jpg',    alt: 'Maple Market 商品ページ' },
      { src: 'images/Makuake_12-1024x500.jpg',       alt: 'Maple Market 商品ページ' },
    ],
  },
];

// ロゴ・CI / VI
const identityItems = [
  {
    tag:      'Visual Identity',
    title:    'テックプレッソ株式会社',
    desc:     'VI（サービスロゴ）デザイン制作／ディレクション',
    url:      'https://tecpresso.co.jp/',
    images:   [{ src: 'images/cypherlayer-vi.webp', alt: 'テックプレッソ株式会社 VI' }],
    contain:  true,
  },
  {
    tag:      'Corporate Identity',
    title:    '柳ヶ瀬技研株式会社',
    desc:     'CIデザイン制作／ディレクション',
    url:      'https://yanagase.tech/',
    images:   [{ src: 'images/yanagase-ci.webp', alt: '柳ヶ瀬技研株式会社 CI' }],
    contain:  true,
  },
  {
    tag:      'Visual Identity / Corporate Identity',
    title:    '株式会社田中工業所',
    desc:     'CI・看板・名刺デザイン制作／ディレクション／ブランディング相談',
    url:      'https://tanaka-kgs.co.jp/',
    images:   [{ src: 'images/tanaka-kgs-ci.webp', alt: '株式会社田中工業所 CI' }],
    contain:  true,
  },
  {
    tag:      'Corporate Identity / Business Card',
    title:    '株式会社MEBAE',
    desc:     'CI・名刺デザイン制作／ディレクション／ブランディング相談',
    url:      'https://mebae-re.com/',
    images:   [{ src: 'images/MEBAE_CI-01.webp', alt: '株式会社MEBAE CI' }],
    contain:  true,
  },
  {
    tag:      'Corporate Identity / Business Card',
    title:    'KUMADE株式会社',
    desc:     'CI・名刺デザイン制作／ディレクション／ブランディング相談',
    url:      'https://kumade-kk.com/',
    images:   [{ src: 'images/KUMADE_CI-01.webp', alt: 'KUMADE株式会社 CI' }],
    contain:  true,
  },
  {
    tag:      'Visual Identity',
    title:    'まるまど',
    desc:     'VIデザイン制作／ディレクション／ブランディング相談',
    url:      'https://www.instagram.com/marumado_cafe/',
    images:   [{ src: 'images/marumado-logo-01.webp', alt: 'まるまど ロゴ' }],
    contain:  true,
  },
];

// スマホの2列表示で、言葉の途中で折り返さないように、改行してよい位置を入れる
// （<wbr> の位置だけで折り返すのは max-md:break-keep を付けた要素）
const withBreaks = (text) => text
  .replace(/(／|・|、|）|株式会社|工場に|からも|向け)/g, '$1<wbr>')
  .replace(/(（|株式会社|デザイン|ディレクション|ブランディング|制作|相談|監修|管理|コーポレート|サイト|パンフレット|ポスター|画像|三つ折り|サービス|専用|マイスター|ジャケット|ポール|ステリ|感染症|モントリート|LP)/g, '<wbr>$1');
const KEEP = 'max-md:break-keep max-md:[overflow-wrap:anywhere]';
// 分類名が長いときは「/」の後ろで折り返し、単語のかたまりは途中で切らない
const tagHtml = (tag) => tag.split(' / ')
  .map((part, i, all) => `<span class="inline-block">${part}${i < all.length - 1 ? ' /' : ''}</span>`)
  .join(' ');

/* ── レンダリング ── */

function renderWebItems(container) {
  webItems.forEach(({ tag, title, desc, url }) => {
    container.insertAdjacentHTML('beforeend', `
      <a href="${url}" target="_blank" rel="noopener"
         class="group bg-white p-4 md:p-6 flex flex-col gap-3 hover:bg-gray-50 transition-colors">
        <span class="text-xs tracking-[0.2rem] text-muted max-md:text-[0.625rem] max-md:tracking-[0.1rem]">${tagHtml(tag)}</span>
        <h3 class="text-base font-medium group-hover:text-footer transition-colors ${KEEP}">${withBreaks(title)}</h3>
        <p class="text-sm text-muted leading-relaxed ${KEEP}">${withBreaks(desc)}</p>
        <span class="text-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform mt-auto pt-2"><svg class="w-3 h-3" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9L9 3M5 3h4v4"/></svg></span>
      </a>
    `);
  });
}

function renderImageItems(container, items) {
  items.forEach(({ tag, title, desc, url, images, contain, note }) => {
    const fit = contain ? 'object-contain p-4' : 'object-cover';
    const thumb = images[0];
    const imagesJson = JSON.stringify(images).replace(/"/g, '&quot;');
    const multi = images.length > 1;
    const extIcon = `<span class="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9L9 3M5 3h4v4"/></svg></span>`;
    container.insertAdjacentHTML('beforeend', `
      <div class="flex flex-col gap-3">
        <div class="group relative bg-gray-50 aspect-square overflow-hidden cursor-pointer" onclick="openLightbox(JSON.parse(this.dataset.images), 0)" data-images="${imagesJson}">
          <img loading="lazy" decoding="async" src="${thumb.src}" alt="${thumb.alt}"
               class="w-full h-full ${fit} group-hover:scale-105 transition-transform" />
          ${multi ? `<span class="absolute bottom-2 right-2 bg-overlay/50 text-white text-xs px-1.5 py-0.5 tracking-widest">${images.length}</span>` : ''}
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-xs tracking-[0.2rem] text-muted max-md:text-[0.625rem] max-md:tracking-[0.1rem]">${tagHtml(tag)}</span>
          ${url ? `<a href="${url}" target="_blank" rel="noopener" class="group inline-flex items-center gap-1 hover:text-footer transition-colors">
            <h3 class="text-sm font-medium min-w-0 ${KEEP}">${withBreaks(title)}</h3>${extIcon}
          </a>` : `<h3 class="text-sm font-medium min-w-0 ${KEEP}">${withBreaks(title)}</h3>`}
          <p class="text-sm text-muted leading-relaxed ${KEEP}">${withBreaks(desc)}</p>
          ${note ? `<p class="relative mt-2 rounded-xl bg-gray-100 px-3 py-2 text-xs text-muted leading-relaxed ${KEEP}"><span class="absolute -top-1 left-4 w-2 h-2 rotate-45 bg-gray-100" aria-hidden="true"></span>${withBreaks(note)}</p>` : ''}
        </div>
      </div>
    `);
  });
}

/* ── 自動レンダリング ── */
document.addEventListener('DOMContentLoaded', () => {
  const webGrid     = document.getElementById('web-grid');
  const graphicGrid = document.getElementById('graphic-grid');
  const identityGrid = document.getElementById('identity-grid');
  if (webGrid)     renderWebItems(webGrid);
  if (graphicGrid)  renderImageItems(graphicGrid, graphicItems);
  if (identityGrid) renderImageItems(identityGrid, identityItems);
});
