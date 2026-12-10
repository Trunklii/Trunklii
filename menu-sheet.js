// 紙の料金表（studios.<store>.menuSheets）を、紙と同じレイアウトで描く共通モジュール。
// plans.html（2枚まとめて）と plan-detail.html（1枚だけ）の両方から使う。
// ここに1本化していないと、片方だけ直してもう片方がずれる。
//
// 見た目の出どころは紙の資料「七五三 撮影メニュー SHICHI-GO-SAN・2026」:
//   ・料金は白いカードを間隔をあけて並べる（罫線の格子ではない）
//   ・撮影料金は横一列の1枚のカード。赤い小さなラベルを中央に置く
//   ・「＋」でプランに繋ぐ
//   ・プランは写真つきカード。名前 → 英字（赤）→ 大きな金額 → 土日祝の加算 → 含まれるもの
//   ・オプションは白いカードに、点線のリーダーで名前と金額を左右に並べる
//   ・ハイシーズンの加算は最下部に赤字で1行
//
// CSS もこのファイルが持つ（HTML 側に置くと2ページで二重管理になる）。
// 金額は必ず site-data.js から取る。HTML に直書きしないこと。
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var yen = function (n) { return '¥' + Number(n).toLocaleString('ja-JP'); };

  var CSS = [
    '.mn-sheet{max-width:1080px;margin:0 auto;scroll-margin-top:88px}',
    '.mn-sheet + .mn-sheet{margin-top:5rem;padding-top:4rem;border-top:1px solid var(--border)}',
    '.mn-eyebrow{font-family:var(--sans);font-weight:300;font-size:.62rem;letter-spacing:.3em;color:var(--accent-text);text-align:center;margin:0 0 .9rem}',
    '.mn-title{font-family:var(--serif);font-weight:300;font-size:clamp(1.35rem,4vw,2.1rem);letter-spacing:.22em;text-align:center;margin:0}',
    '.mn-rule{width:64px;height:1px;background:var(--accent);margin:1.4rem auto 2.2rem}',
    '.mn-lead{font-family:var(--serif);font-weight:300;font-size:.82rem;line-height:1.95;color:var(--mid);text-align:center;max-width:640px;margin:0 auto 2.2rem}',
    '.mn-lead b{font-weight:400;color:var(--ink)}',
    /* ── ① 撮影料金：横一列の1枚のカード ── */
    '.mn-feebox{background:#fff;border-radius:3px;box-shadow:0 1px 3px rgba(31,20,16,.06);padding:1.6rem 1.4rem 1.5rem}',
    '.mn-feebox-t{font-family:var(--serif);font-weight:400;font-size:.82rem;letter-spacing:.24em;color:var(--accent-text);text-align:center;margin-bottom:1rem}',
    '.mn-fee{display:flex;flex-wrap:wrap;justify-content:center;gap:.8rem 0}',
    /* 料金の間は華奢な縦罫で区切る（狭い画面では横罫） */
    '.mn-fee-i{display:flex;align-items:baseline;gap:.7rem;padding:.15rem 2.4rem}',
    '.mn-fee-i + .mn-fee-i{border-left:1px solid var(--border)}',
    /* 3つが1行に収まらない幅で折り返すと、2行目の頭に縦罫が残る。
       中間の幅は余白を詰め、それでも入らない幅（760px以下）は縦に積んで横罫にする */
    '@media(max-width:900px){.mn-fee-i{padding:.15rem 1.4rem}}',
    '@media(max-width:760px){.mn-fee{gap:0}',
    '.mn-fee-i{width:100%;justify-content:space-between;padding:.75rem .2rem}',
    '.mn-fee-i + .mn-fee-i{border-left:0;border-top:1px solid var(--border)}}',
    '.mn-fee-i span{font-family:var(--serif);font-weight:300;font-size:.86rem;color:var(--ink)}',
    '.mn-fee-i b{font-family:var(--display);font-style:normal;font-weight:400;font-size:1.3rem;white-space:nowrap;font-variant-numeric:lining-nums}',
    '.mn-plus{text-align:center;font-family:var(--sans);font-weight:300;font-size:1.15rem;color:var(--accent);margin:1.5rem 0}',
    /* プランとオプションは、極細の罫線で囲って区切りを作る。
       囲みの見出しは「753撮影料金」と同じ字づかい（.mn-feebox-t と同じ） */
    '.mn-group{border:1px solid var(--border);padding:1.5rem 1.4rem 1.6rem;margin-top:0}',
    '.mn-group + .mn-group{margin-top:1.6rem}',
    '.mn-group-t{font-family:var(--serif);font-weight:400;font-size:.82rem;letter-spacing:.24em;color:var(--accent-text);text-align:center;margin-bottom:1.2rem}',
    '.mn-group-t small{display:block;font-family:var(--serif);font-weight:300;font-size:.7rem;letter-spacing:.08em;color:var(--mid);margin-top:.35rem}',
    /* 撮影料金＋オプションの2段組（isDuo のとき）。狭い画面では今までどおり縦に積む */
    '@media(min-width:860px){.mn-duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.6rem;align-items:stretch}',
    '.mn-duo>.mn-group{min-width:0}',
    '.mn-duo>.mn-group + .mn-group{margin-top:0}}',
    /* ── ② プラン ── */
    /* 料金表の上の写真の列（sheet.photos があるとき・グループフォト 2026-12-10）。スマホは2枚ずつ */
    '.mn-photos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.6rem;margin:0 0 2.2rem}',
    '.mn-photos span{aspect-ratio:3/2;background-size:cover;background-position:center;border-radius:2px}',
    '@media(max-width:600px){.mn-photos{grid-template-columns:repeat(2,minmax(0,1fr));gap:.4rem}}',
    '.mn-plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.4rem;align-items:start}',
    '.mn-plans.one{grid-template-columns:minmax(0,380px);justify-content:center}',
    '.mn-plan{background:#fff;border-radius:3px;box-shadow:0 1px 3px rgba(31,20,16,.06);overflow:hidden;display:flex;flex-direction:column}',
    '.mn-plan-img{aspect-ratio:16/10;background-size:cover;background-position:center}',
    /* 撮影料金の写真は衣装の置き写真で縦に長いので、3:2 で切れないように見せる */
    '.mn-plans.fee .mn-plan-img{aspect-ratio:3/2}',
    '.mn-plan-b{padding:1.5rem 1.4rem 1.6rem}',
    '.mn-plan-n{font-family:var(--serif);font-weight:300;font-size:1.05rem;letter-spacing:.06em;color:var(--ink)}',
    '.mn-plan-en{font-family:var(--sans);font-weight:300;font-size:.58rem;letter-spacing:.16em;color:var(--accent-text);margin:.3rem 0 1rem}',
    '.mn-plan-p{font-family:var(--display);font-style:normal;font-weight:300;font-size:2.1rem;line-height:1;color:var(--ink);font-variant-numeric:lining-nums}',
    '.mn-plan-p em{font-style:normal;font-family:var(--sans);font-weight:300;font-size:.58rem;color:var(--mid);margin-left:.4rem}',
    '.mn-plan-add{font-family:var(--serif);font-weight:300;font-size:.78rem;color:var(--mid);margin-top:.6rem}',
    '.mn-plan-add b{font-weight:400;color:var(--accent-text);margin-left:.3em}',
    '.mn-plan-l{list-style:none;padding:1.1rem 0 0;margin:1.1rem 0 0;border-top:1px solid var(--border);font-family:var(--serif);font-weight:300;font-size:.8rem;line-height:2;color:var(--ink)}',
    '.mn-plan-l li{position:relative;padding-left:1rem}',
    '.mn-plan-l li::before{content:"";position:absolute;left:0;top:.85em;width:5px;height:5px;border-radius:50%;background:var(--accent)}',
    '.mn-plan-note{font-family:var(--serif);font-weight:300;font-size:.7rem;line-height:1.8;color:var(--mid);margin-top:.5rem;padding-left:1rem}',
    /* ── ③ オプション ── */
    '.mn-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.4rem;align-items:start}',
    /* grid の 1fr は min-content より小さくならないので、名前が長いと列が広がって囲みからはみ出す。
       minmax(0,1fr) と min-width:0 で縮めるようにし、名前は折り返す（省略記号で切らない） */
    '.mn-og{min-width:0}',
    /* 紙は左の列に「生花髪飾り」と「その他（OTHERS）」を積み、残り2つを右の2列に置いている。4群のときだけその並びを再現する */
    '@media(min-width:860px){.mn-opts.g4{grid-template-columns:repeat(3,1fr)}',
    '}',
    /* 左の列の2つは .mn-ogpair で包んで積む（スマホではこの2つを1枚のカードにまとめて横に送る） */
    '.mn-ogpair{display:flex;flex-direction:column;gap:1.4rem;min-width:0}',
    '@media(min-width:860px){.mn-opts.g4{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '.mn-og{background:#fff;border-radius:3px;box-shadow:0 1px 3px rgba(31,20,16,.06);padding:1.5rem 1.4rem 1.4rem}',
    '.mn-og-t{font-family:var(--serif);font-weight:400;font-size:.88rem;letter-spacing:.22em;color:var(--accent-text);text-align:center}',
    '.mn-og-t small{display:block;font-family:var(--sans);font-weight:300;font-size:.6rem;letter-spacing:.2em;color:var(--mid);margin-top:.35rem}',
    '.mn-og dl{margin:1rem 0 0;font-family:var(--serif);font-weight:300;font-size:.82rem}',
    '.mn-row{display:flex;align-items:baseline;gap:.5rem;padding:.6rem 0;border-top:1px solid var(--border);flex-wrap:nowrap}',
    '.mn-row .n{color:var(--ink);min-width:0;line-height:1.7}',
    '.mn-row .n.kp{word-break:keep-all;overflow-wrap:anywhere}',
    '.mn-row .dots{flex:1;border-bottom:1px dotted var(--line-strong,rgba(31,20,16,.26));transform:translateY(-.25em);min-width:1rem}',
    '.mn-row .p{font-family:var(--display);font-style:normal;font-weight:400;font-size:.95rem;white-space:nowrap;font-variant-numeric:lining-nums}',
    '.mn-og .mn-sub{font-family:var(--serif);font-weight:300;font-size:.7rem;line-height:1.8;color:var(--mid);padding:0 0 .5rem}',
    '.mn-og .mn-head{font-family:var(--serif);font-weight:400;font-size:.8rem;color:var(--accent-text);padding:.9rem 0 .1rem}',
    '.mn-og .mn-link{display:block;margin-top:.9rem;text-align:right;font-family:var(--serif);font-size:.76rem;letter-spacing:.06em;color:var(--accent,#7a3b4a);text-decoration:none;border-bottom:none}',
    /* 写真のバナー（link.images があるとき・大人着物 2026-11-30） */
    '.mn-og .mn-banner{position:relative;display:block;margin-top:1.1rem;height:128px;overflow:hidden;text-decoration:none;color:#fff;background:#3a302a}',
    '.mn-og .mn-banner-imgs{position:absolute;inset:0;display:flex}',
    '.mn-og .mn-banner-imgs span{flex:1;background-size:cover;background-position:center;transition:transform .6s ease}',
    '.mn-og .mn-banner::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(28,20,16,.72) 0%,rgba(28,20,16,.38) 60%,rgba(28,20,16,.2) 100%)}',
    '.mn-og .mn-banner-t{position:absolute;left:1rem;right:1rem;bottom:.9rem;z-index:1;display:flex;flex-direction:column;gap:.15rem}',
    '.mn-og .mn-banner-t small{font-family:var(--sans);font-weight:300;font-size:.56rem;letter-spacing:.2em;text-transform:uppercase;opacity:.85}',
    '.mn-og .mn-banner-t b{font-family:var(--serif);font-weight:400;font-size:.92rem;letter-spacing:.08em}',
    '.mn-og .mn-banner:hover .mn-banner-imgs span{transform:scale(1.04)}',
    '.mn-og .mn-note{font-family:var(--serif);font-weight:300;font-size:.7rem;line-height:1.85;color:var(--mid);margin:.8rem 0 0;padding-top:.7rem;border-top:1px solid var(--border)}',
    /* ── 最下部 ── */
    '.mn-foot{font-family:var(--serif);font-weight:400;font-size:.95rem;letter-spacing:.06em;color:var(--accent-text);text-align:center;margin:2.6rem 0 1rem}',
    '.mn-notes{list-style:none;padding:0;margin:0;font-family:var(--serif);font-weight:300;font-size:.74rem;line-height:1.95;color:var(--mid);text-align:center;max-width:760px;margin-left:auto;margin-right:auto}',
    /* 加算の一文（.mn-foot）が無いメニューは、注記が囲みの枠に貼りつくので間をあける */
    '.mn-group + .mn-notes{margin-top:1.8rem}',
    /* 2段組では注記を右の段のオプションの下に置く。段の幅に合わせて左寄せ */
    '.mn-duo .mn-notes{margin-top:1.4rem;text-align:left;max-width:none}',
    /* スマホでは、カードを横に並べて指で左右に送る（縦に長くなりすぎるため。2026-10-17 川島さん）。
       次のカードの端を少し見せて横に続くと分かるようにし、下の点で何枚目かを示す。PC は今までどおり */
    '.mn-dots{display:none}',
    '@media(max-width:600px){',
    '.mn-plans,.mn-opts{grid-template-columns:1fr;gap:1rem}',
    '.mn-group{padding:1.2rem .9rem 1.3rem}',
    '.mn-notes{text-align:left}',
    '.mn-swipe{display:flex;gap:.8rem;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;margin:0 -.9rem;padding:0 .9rem .3rem;scroll-padding:0 .9rem}',
    '.mn-swipe::-webkit-scrollbar{display:none}',
    '.mn-swipe>*{flex:0 0 86%;min-width:0;scroll-snap-align:start}',
    /* 横に並べた列は、いちばん高いカードに高さをそろえる（そろえないと短いカードの下に地の色が大きく空く） */
    '.mn-plans.mn-swipe,.mn-opts.mn-swipe{align-items:stretch}',
    /* 七五三の「生花髪飾り」と「その他」は1枚にまとめる。どちらも行が少なく、
       いちばん高い「きょうだい」にそろえると下が大きく白く空くため（2026-10-17 川島さん） */
    '.mn-ogpair{gap:0;background:#fff;border-radius:3px;box-shadow:0 1px 3px rgba(31,20,16,.06)}',
    '.mn-ogpair>.mn-og{background:none;box-shadow:none;border-radius:0}',
    '.mn-ogpair>.mn-og+.mn-og{margin:0 1.4rem;padding:1.4rem 0;border-top:1px solid var(--border)}',
    '.mn-dots{display:flex;justify-content:center;gap:.55rem;margin-top:.8rem}',
    '.mn-dots i{width:6px;height:6px;border-radius:50%;background:var(--border);transition:background .2s}',
    '.mn-dots i.on{background:var(--accent)}',
    '}',
  ].join('\n');

  var cssDone = false;
  function injectCss() {
    if (cssDone || document.getElementById('mn-sheet-css')) { cssDone = true; return; }
    var el = document.createElement('style');
    el.id = 'mn-sheet-css';
    el.textContent = CSS;
    document.head.appendChild(el);
    cssDone = true;
  }

  function feeBox(step) {
    // 写真があるときは、プラン料金と同じカードの形で並べる
    if ((step.items || []).some(function (f) { return f.image; })) {
      return groupBox({ title: step.label }, '<div class="mn-plans fee' + (step.items.length > 1 ? ' mn-swipe' : ' one') + '">' + step.items.map(function (f) {
        return '<div class="mn-plan">'
          + (f.image ? '<div class="mn-plan-img" style="background-image:url(\'' + esc(f.image) + '\')" role="img" aria-label="' + esc(f.label) + '"></div>' : '')
          + '<div class="mn-plan-b">'
          + '<div class="mn-plan-n">' + esc(f.label) + '</div>'
          + (f.en ? '<div class="mn-plan-en">' + esc(f.en) + '</div>' : '')
          + '<div class="mn-plan-p">' + yen(f.price) + '<em>税込</em></div>'
          + '</div></div>';
      }).join('') + '</div>');
    }
    var items = (step.items || []).map(function (f) {
      return '<div class="mn-fee-i"><span>' + esc(f.label) + '</span><b>' + yen(f.price) + '</b></div>';
    }).join('');
    return '<div class="mn-feebox">'
      + (step.label ? '<div class="mn-feebox-t">' + esc(step.label) + '</div>' : '')
      + '<div class="mn-fee">' + items + '</div></div>';
  }

  function groupBox(step, inner) {
    var sub = step.sub ? '<small>' + esc(step.sub) + '</small>' : '';
    return '<div class="mn-group">'
      + (step.title ? '<div class="mn-group-t">' + esc(step.title) + sub + '</div>' : '')
      + inner + '</div>';
  }

  function planCards(step, sur) {
    var items = step.items || [];
    var add = (sur && sur.weekend)
      ? '<div class="mn-plan-add">' + esc(sur.weekendLabel || '') + '<b>' + esc(sur.weekend) + '</b></div>'
      : '';
    return '<div class="mn-plans' + (items.length === 1 ? ' one' : ' mn-swipe') + '">' + items.map(function (p) {
      return '<div class="mn-plan">'
        + (p.image ? '<div class="mn-plan-img" style="background-image:url(\'' + esc(p.image) + '\')" role="img" aria-label="' + esc(p.name) + '"></div>' : '')
        + '<div class="mn-plan-b">'
        + '<div class="mn-plan-n">' + esc(p.name) + '</div>'
        + (p.en ? '<div class="mn-plan-en">' + esc(p.en) + '</div>' : '')
        + '<div class="mn-plan-p">' + yen(p.price) + '<em>税込</em></div>'
        + add
        + '<ul class="mn-plan-l">' + (p.includes || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
        + (p.note ? '<div class="mn-plan-note">（' + esc(p.note) + '）</div>' : '')
        + '</div></div>';
    }).join('') + '</div>';
  }

  function optionGroups(step) {
    var items = step.items || [];
    var cards = items.map(function (g) {
      var rows = (g.rows || []).map(function (r) {
        if (r.head) return '<div class="mn-head">' + esc(r.head) + '</div>';
        // 「着付け＋和装ヘアセット」などは、スマホで1文字だけ次の行に落ちないよう「＋」の後でだけ折り返す（2026-11-17）
        var nm = /＋/.test(r.name || '') ? '<span class="n kp">' + esc(r.name).replace(/＋/g, '＋<wbr>') : '<span class="n">' + esc(r.name);
        return '<div class="mn-row">' + nm + '</span>'
          + '<span class="dots"></span><span class="p">' + esc(r.price) + '</span></div>'
          + (r.sub ? '<div class="mn-sub">（' + esc(r.sub) + '）</div>' : '');
      }).join('');
      return '<div class="mn-og">'
        + '<div class="mn-og-t">' + esc(g.title) + (g.en ? '<small>' + esc(g.en) + '</small>' : '') + '</div>'
        + '<dl>' + rows + '</dl>'
        + (g.note ? '<p class="mn-note">' + esc(g.note) + '</p>' : '')
        + (g.link ? (g.link.images && g.link.images.length
            ? '<a class="mn-banner" href="' + esc(g.link.href) + '" aria-label="' + esc(g.link.label) + '">'
              + '<span class="mn-banner-imgs">' + g.link.images.map(function(f){ return '<span style="background-image:url(\'' + esc(f) + '\')"></span>'; }).join('') + '</span>'
              + '<span class="mn-banner-t">' + (g.link.en ? '<small>' + esc(g.link.en) + '</small>' : '') + '<b>' + esc(g.link.label) + ' ›</b></span></a>'
            : '<a class="mn-link" href="' + esc(g.link.href) + '">' + esc(g.link.label) + ' ›</a>') : '')
        + '</div>';
    });
    // 4群（七五三）は、紙と同じく左の列の2つを積む
    // "stack": true が並んだカードは1列に積む（nr. 七五三は大人着物を左端にし、生花髪飾り＋その他を積む・2026-11-30）
    if (items.some(function (g) { return g.stack; })) {
      var out = [];
      for (var i = 0; i < cards.length; i++) {
        if (items[i].stack && items[i + 1] && items[i + 1].stack) {
          out.push('<div class="mn-ogpair">' + cards[i] + cards[i + 1] + '</div>'); i++;
        } else out.push(cards[i]);
      }
      cards = out;
    } else if (cards.length === 4) cards = ['<div class="mn-ogpair">' + cards[0] + cards[1] + '</div>', cards[2], cards[3]];
    return '<div class="mn-opts' + (items.length === 4 ? ' g4' : '') + (items.length > 1 ? ' mn-swipe' : '') + '">' + cards.join('') + '</div>';
  }

  /* 撮影料金のカードが1枚だけ（Birthday）のときは、撮影料金とオプションを横に並べる。
     縦に積むと、1枚のカードの左右と、行数の少ないオプションの右側が大きく空くため */
  function isDuo(steps) {
    return steps.length === 2
      && steps[0].type === 'plans' && (steps[0].items || []).length === 1
      && steps[1].type === 'optionGroups';
  }

  // host: 描画先の要素 / sheets: 描く menuSheets の配列（1枚でも複数でも）
  function renderSheets(host, sheets) {
    if (!host) return;
    injectCss();
    sheets = sheets || [];
    if (sheets.length === 0) {
      host.innerHTML = '<p class="mn-lead">料金表は準備中です。</p>';
      return;
    }
    host.innerHTML = sheets.map(function (sh) {
      var sur = sh.surcharge || {};
      var steps = sh.steps || [];
      var duo = isDuo(steps);
      var notes = (sh.notes || []).slice();
      notes.push('表示価格はすべて税込です。');
      var notesHtml = '<ul class="mn-notes">' + notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
      var body = steps.map(function (st, i) {
        if (st.type === 'fees') return feeBox(st) + '<div class="mn-plus">＋</div>';
        if (st.type === 'plans') return groupBox(st, planCards(st, sur));
        // 2段組のときは、注記を右の段（オプションの囲み）の中に入れる
        if (st.type === 'optionGroups') return groupBox(st, optionGroups(st) + (duo ? notesHtml : ''));
        return '';
      }).join('');
      if (duo) body = '<div class="mn-duo">' + body + '</div>';
      return '<section class="mn-sheet" id="mn-' + esc(sh.key) + '">'
        + (sh.eyebrow ? '<p class="mn-eyebrow">' + esc(sh.eyebrow) + '</p>' : '')
        + '<h2 class="mn-title">' + esc(sh.title) + '</h2>'
        + '<div class="mn-rule"></div>'
        + (sh.lead ? '<p class="mn-lead">' + sh.lead + '</p>' : '')
        + (sh.photos && sh.photos.length ? '<div class="mn-photos">' + sh.photos.map(function (f) { return '<span style="background-image:url(\'' + esc(f) + '\')" role="img" aria-label="' + esc(sh.title) + '"></span>'; }).join('') + '</div>' : '')
        + body
        + (sur.footer ? '<div class="mn-foot">' + esc(sur.footer) + '</div>' : '')
        + (duo ? '' : notesHtml)
        + '</section>';
    }).join('');

    addDots(host);

    /* 料金表は JS で描くので、ページを開いた時点では #mn-753 などの要素がまだ無い。
       ブラウザの自動スクロールはその時点で1度きり走って空振りするため、
       描き終えたあとに自分でアンカーまで送る。 */
    scrollToHash();
  }

  // スマホで横に送るカードの列（.mn-swipe）の下に、何枚目かを示す点を付ける。点は飾りなので読み上げない
  function addDots(host) {
    Array.prototype.forEach.call(host.querySelectorAll('.mn-swipe'), function (row) {
      var n = row.children.length;
      var dots = document.createElement('div');
      dots.className = 'mn-dots';
      dots.setAttribute('aria-hidden', 'true');
      dots.innerHTML = new Array(n + 1).join('<i></i>');
      row.parentNode.insertBefore(dots, row.nextSibling);
      var raf = 0;
      function mark() {
        raf = 0;
        var step = row.children[1].offsetLeft - row.children[0].offsetLeft || 1;
        // 最後のカードは端まで送っても左にそろわないことがあるので、右端に着いたら最後の点にする
        var i = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2 ? n - 1 : Math.round(row.scrollLeft / step);
        for (var k = 0; k < n; k++) dots.children[k].className = k === i ? 'on' : '';
      }
      var later = function () { if (!raf) raf = requestAnimationFrame(mark); };
      row.addEventListener('scroll', later, { passive: true });
      window.addEventListener('resize', later);
      mark();
    });
  }

  function scrollToHash() {
    var id = (location.hash || '').replace(/^#/, '');
    if (!id) return;
    var el = document.getElementById(decodeURIComponent(id));
    if (!el) return;
    // どの要素がスクロールしているか（body か html か）はページによって違うので、
    // 自前で座標を計算せず scrollIntoView に任せる。
    // 追従ヘッダーのぶんの余白は CSS の scroll-margin-top が持つ。
    el.scrollIntoView({ block: 'start' });
  }

  global.MenuSheet = {
    render: renderSheets,
    // studio から key で1枚だけ取り出す（plan-detail.html 用）
    sheetFor: function (studio, key) {
      return ((studio && studio.menuSheets) || []).filter(function (s) { return s.key === key; });
    },
  };
})(window);
