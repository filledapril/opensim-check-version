const pages = [
  { group: "TOP", name: "トップページ", path: "/", purpose: "ブランド紹介、プランの入口、お申し込みへの案内", status: "待制作", kind: "home" },
  { group: "特徴", name: "OPEN SIMとは", path: "/features/about/", purpose: "OPEN SIMのサービス内容を紹介します。", status: "待制作" },
  { group: "特徴", name: "OPEN SIMの特徴", path: "/features/benefits/", purpose: "サービスの特徴や、利用時に確認できることを紹介します。", status: "待制作" },
  { group: "特徴", name: "ブランドコンセプト", path: "/features/concept/", purpose: "OPEN SIMが大切にする考え方を紹介します。", status: "待制作" },
  { group: "特徴", name: "ご利用者様の声", path: "/features/voices/", purpose: "ご利用者の体験や事例を紹介します。", status: "待制作", note: "掲載する場合は、ご本人の許可を得た内容を使用します。" },
  { group: "特徴", name: "こんな方におすすめ", path: "/features/recommend/", purpose: "サービスがどのような方に合うか、判断材料を案内します。", status: "待制作" },
  { group: "特徴", name: "通信品質・対応エリア", path: "/features/coverage/", purpose: "通信エリア、対応端末、通信品質に関する情報を案内します。", status: "待制作" },
  { group: "料金・プラン", name: "料金プラン一覧", path: "/plans/", purpose: "各プランを比較し、条件を確認できます。", status: "待制作" },
  { group: "料金・プラン", name: "料金プラン詳細", path: "/plans/detail/", purpose: "プランごとの内容、利用条件、料金を案内します。", status: "待制作" },
  { group: "料金・プラン", name: "eSIM", path: "/plans/esim/", purpose: "eSIMの利用条件、対応端末、設定までの流れを案内します。", status: "待制作" },
  { group: "料金・プラン", name: "物理SIM", path: "/plans/sim-card/", purpose: "物理SIMの基本、取り付け方法、安全な取り扱いを案内します。", status: "待制作" },
  { group: "料金・プラン", name: "お支払い方法", path: "/plans/payment/", purpose: "利用できるお支払い方法と、各方法の注意事項を案内します。", status: "待制作" },
  { group: "料金・プラン", name: "MNPについて", path: "/plans/mnp-in/", purpose: "現在の電話番号を引き継いで申し込む方法を案内します。", status: "待制作" },
  { group: "料金・プラン", name: "プラン変更", path: "/plans/change/", purpose: "契約中のプランを変更する方法と条件を案内します。", status: "待制作" },
  { group: "料金・プラン", name: "解約・MNP転出", path: "/plans/cancel-portout/", purpose: "解約や他社への番号移行に必要な手続きと注意事項を案内します。", status: "待制作" },
  { group: "お申し込み", name: "ご利用の流れ", path: "/application/flow/", purpose: "申し込みから利用開始までの流れを案内します。", status: "待制作" },
  { group: "お申し込み", name: "お申し込み準備", path: "/application/preparation/", purpose: "申し込み前に確認・準備する内容を案内します。", status: "待確認", note: "申込条件や準備事項のページと統合するか確認が必要です。" },
  { group: "お申し込み", name: "本人確認", path: "/application/identity-verification/", purpose: "本人確認の方法、必要書類、注意事項を案内します。", status: "待制作" },
  { group: "お申し込み", name: "WEBお申し込み", path: "/application/web/", purpose: "オンライン申し込みの入口と操作手順を案内します。", status: "待制作" },
  { group: "お申し込み", name: "店舗でのお申し込み", path: "/application/store/", purpose: "店舗で申し込む場合の流れを案内します。", status: "待確認", note: "店舗での申し込みに対応するか確認が必要です。" },
  { group: "お申し込み", name: "SIMのお受け取り", path: "/application/receive-sim/", purpose: "SIMカード・eSIMの受け取りと利用開始方法を案内します。", status: "待確認", note: "商品ごとの受け取り方法を確認する必要があります。" },
  { group: "お申し込み", name: "申込完了後の流れ", path: "/application/after-application/", purpose: "お申し込み完了後のご案内と、ご利用開始までの流れを案内します。", status: "待制作" },
  { group: "サポート", name: "よくあるご質問", path: "/support/faq/", purpose: "料金、契約、本人確認、MNP、設定などの質問を探せます。", status: "制作済み" },
  { group: "サポート", name: "APN設定ガイド", path: "/support/apn/", purpose: "iPhone・AndroidのAPN設定方法を案内します。", status: "制作済み" },
  { group: "サポート", name: "トラブルシュート", path: "/support/troubleshooting/", purpose: "通信、SIM、通話などの困りごとの確認方法を案内します。", status: "制作済み" },
  { group: "サポート", name: "お問い合わせ", path: "/support/contact/", purpose: "問い合わせ方法、受付時間、事前に確認する情報を案内します。", status: "制作済み" },
  { group: "店舗・パートナー", name: "店舗一覧", path: "/stores/", purpose: "OPEN SIMを取り扱う店舗を地域から探せます。", status: "待確認", note: "掲載するのは取扱いが確認できた店舗のみです。" },
  { group: "店舗・パートナー", name: "販売パートナー募集", path: "/partners/", purpose: "販売パートナーとしての協業について案内します。", status: "待確認", note: "募集条件を確認する必要があります。" },
  { group: "店舗・パートナー", name: "法人のお客様", path: "/business/", purpose: "法人向けの利用・相談窓口を案内します。", status: "待確認", note: "法人向けサービスの範囲を確認する必要があります。" },
  { group: "共通", name: "マイページ", path: "/mypage/", purpose: "既存のマイページへのログイン入口です。", status: "対象外", note: "ログイン後の画面構成は今回の制作対象に含めません。" },
  { group: "会社・法定情報", name: "会社概要", path: "/company/", purpose: "運営会社の基本情報を掲載します。", status: "待確認", note: "正式な会社情報と掲載範囲の確認が必要です。" },
  { group: "会社・法定情報", name: "利用規約", path: "/legal/terms/", purpose: "サービス利用に関する規約を掲載します。", status: "待確認", note: "正式な規約をご用意ください。" },
  { group: "会社・法定情報", name: "プライバシーポリシー", path: "/legal/privacy/", purpose: "個人情報の取り扱いについて掲載します。", status: "待確認", note: "正式な方針・問い合わせ窓口の確認が必要です。" },
  { group: "会社・法定情報", name: "特定商取引法に基づく表記", path: "/legal/tokushoho/", purpose: "該当する場合に、法令に基づく事業者情報を掲載します。", status: "待確認", note: "適用範囲と正式な記載内容を確認してください。" }
];

const groups = ["特徴", "料金・プラン", "お申し込み", "サポート", "店舗・パートナー"];
const main = document.getElementById("app-main");
const nav = document.getElementById("primary-navigation");
const footer = document.getElementById("site-footer");
const menuToggle = document.querySelector(".menu-toggle");
let homeCarouselTimer = null;

function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function routeHref(path) { return `#${path}`; }
function routeFromHash() { return decodeURIComponent(location.hash.replace(/^#/, "").split("?")[0]) || "/"; }
function findPage(path) { return pages.find(page => page.path === path) || pages[0]; }
function link(page, label = page.name, className = "") {
  return `<a class="${className}" data-route href="${routeHref(page.path)}">${esc(label)}</a>`;
}

function renderNavigation() {
  nav.innerHTML = groups.map(group => {
    const items = pages.filter(page => page.group === group);
    return `<details class="nav-group"><summary>${esc(group)}</summary><div class="nav-dropdown">${items.map(page => link(page)).join("")}</div></details>`;
  }).join("");
}

function renderFooter() {
  const footerGroups = ["特徴", "料金・プラン", "お申し込み", "サポート"];
  const groupMarkup = footerGroups.map(group => {
    const items = pages.filter(page => page.group === group);
    return `<section class="footer-group"><h2>${esc(group)}</h2>${items.map(page => link(page)).join("")}</section>`;
  }).join("");
  const legal = pages.filter(page => page.group === "会社・法定情報");
  footer.innerHTML = `<div class="container"><div class="footer-main"><div><a class="brand footer-brand" data-route href="#/"><span class="brand-symbol" aria-hidden="true"><i></i><i></i><i></i></span><span>OPEN SIM</span></a><p>SIM・eSIMの選び方からお申し込み後のサポートまで、必要な情報をわかりやすくご案内します。</p></div><div class="footer-groups">${groupMarkup}</div></div><div class="footer-legal">${legal.map(page => link(page)).join("")}<a data-route href="#/stores/">店舗・パートナー</a><a data-route href="#/mypage/">マイページ</a><span class="copyright">© OPEN SIM</span></div></div>`;
}

function homePage() {
  const heroSlides = [
    { src: "assets/hero-slide-01.jpg", alt: "iPhone Duoのキャンペーンビジュアル" },
    { src: "assets/hero-slide-02.jpg", alt: "iPhone 18 Proのキャンペーンビジュアル" }
  ];
  const heroSlidesMarkup = heroSlides.map((slide, index) => `<div class="carousel-slide${index === 0 ? " is-active" : ""}" role="group" aria-roledescription="スライド" aria-label="${index + 1} / ${heroSlides.length}" aria-hidden="${index !== 0}"><img src="${slide.src}" alt="${esc(slide.alt)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`).join("");
  const heroDotsMarkup = heroSlides.map((_, index) => `<button class="carousel-dot${index === 0 ? " is-active" : ""}" type="button" data-slide-to="${index}" aria-label="スライド${index + 1}を表示" aria-current="${index === 0 ? "true" : "false"}"></button>`).join("");
  const entries = [
    ["OPEN SIMについて", "サービスの特徴や、選べる方法をご紹介します。", "/features/about/"],
    ["料金・プラン", "データ付きプランは月額1,950円から。1年後は月額料金が600円割引に。", "/plans/"],
    ["お支払い方法", "月額料金はコンビニ・PayPayでお支払いいただけます。", "/plans/payment/"],
    ["お申し込みの流れ", "準備から利用開始までを順番にご案内します。", "/application/flow/"]
  ];
  const entryCards = entries.map(([title, description, path]) => `<a class="link-card" data-route href="${routeHref(path)}"><h3>${esc(title)}</h3><p>${esc(description)}</p><span class="card-arrow">詳しく見る <span aria-hidden="true">→</span></span></a>`).join("");
  const photoCards = [
    { src: "assets/home-feature-contract.jpg", alt: "スマートフォンで契約内容を確認する男性", label: "申し込みの選択肢", title: "過去の契約状況に不安がある方にも。", text: "他社とは異なる条件でご検討いただけます。所定の本人確認・審査があり、契約をお約束するものではありません。", path: "/features/recommend/", link: "申し込み条件を見る" },
    { src: "assets/home-feature-monthly-cost.jpg", alt: "電卓で毎月の費用を確認する様子", label: "料金のわかりやすさ", title: "毎月無理なく続けられる料金を。", text: "月額基本料金とオプション料金をわかりやすくご案内。継続利用に応じた割引もご用意しています。", path: "/plans/", link: "料金・プランを見る" },
    { src: "assets/home-feature-support.png", alt: "スタッフが料金資料を案内している様子", label: "利用期間", title: "契約期間の縛り・解約違約金なし。", text: "必要な期間に合わせて、ご自身のペースで利用できます。", path: "/features/about/", link: "OPEN SIMの特徴を見る" }
  ];
  const photoCardMarkup = photoCards.map(card => `<article class="photo-card"><a class="photo-link" data-route href="${routeHref(card.path)}"><img src="${card.src}" alt="${esc(card.alt)}" loading="lazy"><span class="photo-label">${esc(card.label)}</span><div class="photo-card-copy"><h3>${esc(card.title)}</h3><p>${esc(card.text)}</p><span class="card-arrow">${esc(card.link)} <span aria-hidden="true">→</span></span></div></a></article>`).join("");
  const simCards = [
    ["eSIM", "対応端末や設定方法をご確認いただけます。", "/plans/esim/"],
    ["物理SIM", "対応端末や取り付け方法をご案内します。", "/plans/sim-card/"]
  ].map(([title, text, path]) => `<article class="product-card"><h3>${esc(title)}</h3><p>${esc(text)}</p><a data-route href="${routeHref(path)}">利用条件を見る →</a></article>`).join("");
  const steps = [
    ["プランを選ぶ", "料金、データ容量、SIMの種類を確認します。"],
    ["利用条件を確認する", "対応端末、通信エリア、MNPの条件を確認します。"],
    ["本人確認・申し込み", "必要書類とお支払い方法を確認して手続きを進めます。"],
    ["設定して利用開始", "案内に沿ってSIMを設定します。設定方法は端末により異なります。"]
  ].map(([title, description]) => `<article class="step-card"><h3>${esc(title)}</h3><p>${esc(description)}</p></article>`).join("");
  const scenarios = [
    ["クレジットカード以外の支払い方法を探している", "ご利用可能なお支払い方法と、それぞれの条件をご確認ください。", "/plans/payment/"],
    ["他社での申し込みが進まず、次の方法を探している", "通信会社ごとに申し込み条件や確認方法は異なります。OPEN SIMの条件をご確認ください。", "/features/recommend/"],
    ["今使っているスマートフォンを続けて使いたい", "対応端末・通信方式・SIMロックの状態をご確認ください。", "/features/coverage/"]
  ].map(([title, text, path]) => `<a class="scenario-card" data-route href="${routeHref(path)}"><span class="scenario-mark" aria-hidden="true">›</span><span><strong>${esc(title)}</strong><small>${esc(text)}</small></span></a>`).join("");
  const faqs = [
    ["他社で申し込みができなかった場合、OPEN SIMにも申し込めますか？", "他社とOPEN SIMでは申し込み条件や確認方法が異なります。他社での審査結果だけでOPEN SIMの契約可否が決まるわけではありません。OPEN SIMでも所定の本人確認・契約審査を行い、すべてのお申し込みが契約可能となるものではありません。"],
    ["クレジットカードを持っていなくても申し込めますか？", "クレジットカード以外のお支払い方法もご用意しています。利用できる方法や条件は、お申し込み前にご確認ください。"],
    ["今使っているスマートフォンをそのまま使えますか？", "対応端末であれば利用できる場合があります。対応する通信方式・周波数帯やSIMロックの状態をご確認ください。すべての端末での動作を保証するものではありません。"],
    ["月々の通信料金を支払うと、信用情報に記録されますか？", "通信料金のみのお支払いは、信用情報機関への登録対象にならない場合があります。一方、スマートフォン本体の分割払いはクレジット契約として登録されることがあります。OPEN SIMのご利用や月額通信料金のお支払いによる信用情報の回復、登録情報の削除・改善、他社の契約審査通過を保証するものではありません。契約内容や登録の有無は、契約先・信用情報機関へご確認ください。"]
  ].map(([question, answer]) => `<details class="home-faq"><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("");
  return `<section class="hero"><div class="home-carousel" data-carousel role="region" aria-roledescription="カルーセル" aria-label="OPEN SIMのご案内"><div class="carousel-track">${heroSlidesMarkup}</div><button class="carousel-control carousel-prev" type="button" aria-label="前の画像へ">‹</button><button class="carousel-control carousel-next" type="button" aria-label="次の画像へ">›</button><div class="carousel-dots" aria-label="スライド選択">${heroDotsMarkup}</div></div></section>
    <section class="trust-strip"><div class="container trust-inner"><strong>選ぶ前に、料金や手続きの条件を確認。</strong><div class="trust-points"><span>月額料金はクレジットカード以外でもお支払い可能</span><span>SIM・eSIMから選べる</span><span>契約期間の縛り・解約違約金なし</span></div></div></section>
    <section class="section quick-section"><div class="container"><div class="section-heading center"><span class="eyebrow">まずはこちらから</span><h2>知りたいことから、ご覧ください。</h2><p>サービスのこと、料金のこと、お申し込み方法。目的に合わせてお進みいただけます。</p></div><div class="link-grid">${entryCards}</div></div></section>
    <section class="section brand-story"><div class="container brand-story-inner"><div class="brand-story-copy"><span class="eyebrow">OPEN SIMが大切にしていること</span><h2>通信を使いたい気持ちに、<br>もっと選択肢を。</h2><p>申し込み方法や支払い方法は、人それぞれ。OPEN SIMは、サービスの条件をわかりやすくお伝えし、ご自身に合う方法を選べる通信サービスを目指しています。</p><a class="card-arrow" data-route href="#/features/about/">OPEN SIMについて <span aria-hidden="true">→</span></a></div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-heading"><span class="eyebrow">OPEN SIMの特徴</span><h2>自分に合った通信を、無理なく続けるために。</h2><p>申し込み条件、毎月の料金、契約期間。OPEN SIMが大切にしていることをご紹介します。</p></div><div class="photo-card-grid">${photoCardMarkup}</div></div></section>
    <section class="section"><div class="container"><div class="section-heading center"><span class="eyebrow">SIMの使い方</span><h2>端末に合わせて、SIMを選べます。</h2><p>SIMカードとeSIM、それぞれの対応端末や利用条件をご確認ください。</p></div><div class="product-grid">${simCards}</div><div class="mnp-callout"><div><span class="eyebrow">電話番号を引き継ぐ方へ</span><h3>今の電話番号をそのまま使いたい場合は、MNPをご確認ください。</h3><p>お申し込みの前に、現在の契約状況や必要な手続きをご確認ください。</p></div><a class="button button-secondary" data-route href="#/plans/mnp-in/">MNPについて <span aria-hidden="true">→</span></a></div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-heading center"><span class="eyebrow">お申し込みから利用開始まで</span><h2>手順を一つずつ確認できます。</h2><p>必要な確認事項や手続きは、SIMの種類やお申し込み内容によって異なります。</p></div><div class="step-grid step-grid-four">${steps}</div><div class="section-action"><a class="button button-secondary" data-route href="#/application/flow/">詳しい流れを見る</a><a class="button button-primary" data-route href="#/application/web/">お申し込み</a></div></div></section>
    <section class="section section-soft"><div class="container faq-layout"><div class="section-heading"><span class="eyebrow">よくあるご質問</span><h2>お申し込み前の疑問にお答えします。</h2><p>本人確認、支払い方法、端末の利用条件など、事前に確認したい内容をご覧ください。</p><a class="button button-secondary" data-route href="#/support/faq/">よくある質問をすべて見る</a><a class="button button-primary" data-route href="#/application/web/">5分でお申し込み完了</a></div><div class="faq-list">${faqs}</div></div></section>
    <section class="section"><div class="container"><div class="help-banner"><div><h2>お申し込み前のご相談も、利用開始後のサポートも。</h2><p>料金や手続きについて確認したいことがあれば、お問い合わせ窓口をご覧ください。</p></div><a class="button button-primary" data-route href="#/support/contact/">お問い合わせ <span aria-hidden="true">→</span></a></div></div></section>`;
}

function aboutPage() {
  const principles = [
    ["01", "UNDERSTANDING", "過去だけで、未来を決めない。", "一人ひとりの事情に向き合い、今のあなたに合った通信の選択肢を提供します。", "principle-understanding.jpg"],
    ["02", "CONTINUITY", "無理なく、続けられること。", "適正な料金と多様なお支払い方法で、安心して使い続けられるサービスを目指します。", "principle-continuity.jpg"],
    ["03", "NEW BEGINNING", "毎日の積み重ねを、未来の力に。", "日々のご利用とお支払いを積み重ねることが、これからの信頼と新しい選択肢につながると考えています。", "principle-new-beginning.jpg"]
  ].map(([number, english, title, text, image], index) => `<article class="principle-card${index === 2 ? " principle-card-featured" : ""}"><img class="principle-photo" src="assets/${image}" alt="${title}" loading="lazy"><span class="principle-number">${number}</span><div class="principle-card-copy"><span class="principle-english">${english}</span><h3>${title}</h3><p>${text}</p></div><i class="principle-shape" aria-hidden="true"></i></article>`).join("");
  const commitments = [
    ["料金", "適正な料金", "日々の暮らしに無理のない、納得できる料金設定を目指します。", "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><ellipse cx=\"24\" cy=\"12\" rx=\"15\" ry=\"7\"/><path d=\"M9 12v8c0 4 7 7 15 7s15-3 15-7v-8M9 20v8c0 4 7 7 15 7s15-3 15-7v-8M9 28v8c0 4 7 7 15 7s15-3 15-7v-8\"/></svg>"],
    ["支払い", "多様なお支払い方法", "一人ひとりに合った、利用しやすいお支払い方法を用意します。", "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M5 21 24 6l19 15v21H5zM18 42V27h12v15M10 22h28\"/></svg>"],
    ["継続", "継続的な利用をサポート", "安心して長く使い続けられる通信サービスを目指します。", "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M24 42 7 26C-3 13 12 3 24 15 36 3 51 13 41 26z\"/></svg>"]
  ].map(([label, title, text, icon]) => `<article class="commitment-card"><span class="commitment-icon" aria-hidden="true">${icon}</span><span class="commitment-label">${label}</span><h3>${title}</h3><p>${text}</p></article>`).join("");
  const links = [
    ["料金プランを見る", "/plans/", "プラン内容や料金をご確認いただけます。"],
    ["お申し込みの流れを見る", "/application/flow/", "お申し込みから利用開始までをご案内します。"]
  ].map(([title, path, text]) => `<a class="vision-link" data-route href="${routeHref(path)}"><span><strong>${title}</strong><small>${text}</small></span><b aria-hidden="true">→</b></a>`).join("");
  return `<article class="about-page">
    <header class="story-hero">
      <div class="container story-hero-copy"><span class="story-brand">OPEN SIM <i>ABOUT US</i></span><h1>通信から、<br><em>もう一度</em>はじめよう。</h1><p>過去の経験にとらわれず、これからの暮らしに合った通信の選択肢を。</p><span class="story-signature">OPEN SIM｜あなたの「これから」を通信から支える。</span></div>
      <figure class="story-hero-image"><img src="assets/about-main-visual.jpg" alt="スマートフォンを手に案内する女性" loading="lazy"></figure>
      <span class="story-geometry story-geometry-one" aria-hidden="true"></span><span class="story-geometry story-geometry-two" aria-hidden="true"></span>
    </header>
    <section class="story-statement"><div class="container statement-grid"><div class="statement-title"><span class="eyebrow">OPEN SIMの考え方</span><h2>通信は、暮らしを支える大切な基盤。</h2><h3>誰もが、自分らしい毎日を送るために。</h3></div><div class="statement-copy"><p>私たちは、通信が単に電話やインターネットを利用するためのものではなく、社会とつながり、仕事や暮らしを支え、未来の可能性を広げる大切な基盤だと考えています。</p><p>しかし、さまざまな事情から、携帯電話の契約やお支払いに不安を感じ、必要な通信サービスを選ぶことが難しい方もいらっしゃいます。</p><strong>過去の経験によって、これからの可能性まであきらめてほしくない。</strong><p>そんな想いから、OPEN SIMは生まれました。</p></div></div></section>
    <section class="principles-section"><div class="container"><div class="story-section-heading"><span class="eyebrow">OPEN SIMが大切にすること</span><h2>OPEN SIMが大切にする、3つの理念。</h2></div><div class="principles-grid">${principles}</div></div></section>
    <section class="vision-section"><div class="container vision-inner"><span class="eyebrow">OUR VISION</span><h2>通信をもう一度、<br>あたりまえに。</h2><h3>そして、その先にある新しい一歩へ。</h3><p>OPEN SIMは、あなたの「これから」を通信から支えていきます。</p><div class="vision-links">${links}</div></div><span class="vision-circle vision-circle-one" aria-hidden="true"></span><span class="vision-circle vision-circle-two" aria-hidden="true"></span></section>
    <div class="story-endmark"><span>OPEN SIM</span><p>通信から、もう一度はじめよう。</p></div>
  </article>`;
}

function conceptPage() {
  return `<article class="concept-page">
    <header class="concept-hero"><div class="container concept-hero-copy"></div><figure class="concept-hero-image"><img src="assets/concept-hero-room.jpg" alt="明るい室内の風景"></figure><span class="concept-orbit concept-orbit-hero" aria-hidden="true"></span></header>
    <section class="concept-origin"><div class="container concept-centered-copy"><span class="concept-eyebrow">01｜OPEN SIM が生まれた理由</span><h2>OPEN SIM が生まれた理由</h2><h3>通信を、もう一度あたりまえに。</h3><div class="concept-prose"><p>スマートフォンは、今や日々の暮らしに欠かせないものです。</p><p>家族や友人との連絡、仕事、買い物、各種手続き、そして社会とのつながり。</p><p>通信があることで、私たちは日常生活を送り、さまざまな機会にアクセスすることができます。</p><p>しかし、過去の契約状況やお支払いの事情などによって、新たにスマートフォンを契約することが難しくなり、必要な通信サービスを利用できない方もいます。</p><p>電話番号を持つこと、仕事の連絡を受けること、オンラインで手続きをすること。</p><p>多くの人にとって当たり前のことが、誰かにとっては簡単ではない。</p><p>私たちは、そうした一人ひとりの状況に目を向けました。</p><p>通信を必要としているのに、過去の事情によって新しい一歩を踏み出せない。</p><p>そんな方にも、もう一度、安心して通信を利用できる環境を届けたい。</p><p>その想いから、OPEN SIMは生まれました。</p></div></div></section>
    <section class="concept-future"><div class="container concept-centered-copy"><span class="concept-eyebrow">02｜私たちが目指すのは、通信のその先。</span><h2>私たちが目指すのは、<br>通信のその先。</h2><div class="concept-prose"><p>OPEN SIMが提供したいのは、スマートフォンを使えるようにすることだけではありません。</p><p>大切なのは、安心して使い続けられること。</p><p>毎月の料金を無理なく支払い、日々の利用を積み重ねていくこと。</p><p>その積み重ねが、これからの生活を支え、将来、より幅広い通信サービスを選べる可能性につながっていくと、私たちは考えています。</p><p>いつか、また自分に合った通信会社を自由に選べるように。</p><p>OPEN SIMは、その日までの毎日にも寄り添い、一人ひとりの新しいスタートを支えていきます。</p></div></div><span class="concept-orbit concept-orbit-future" aria-hidden="true"></span></section>
    <section class="concept-name"><div class="container concept-centered-copy"><span class="concept-eyebrow">03｜OPEN SIM という名前に込めた想い</span><h2>OPEN SIM という名前に込めた想い。</h2><div class="concept-name-mark" aria-hidden="true"><span>OPEN</span><i></i><span>SIM</span></div><div class="concept-prose"><p>「OPEN」には、開く、広げる、可能性をひらくという意味があります。</p><p>過去の事情によって閉ざされてしまった選択肢を、もう一度ひらくこと。</p><p>今の自分に合った通信サービスを見つけ、安心して使い続けられること。</p><p>そして、その先にある新しい生活や未来へつながっていくこと。</p><p>私たちは、通信を通じて、一人ひとりの可能性を広げていきたいと考えています。</p></div></div></section>
    <section class="concept-ending"><div class="container concept-ending-inner"><span class="concept-eyebrow">Open More Possibilities.</span><h2><span>通信から、</span><span>もう一度はじめよう。</span><em><span>その先に、</span><span>もっと自由な未来を。</span></em></h2><p>OPEN SIMは、あなたの「これから」を通信から支えていきます。</p><span class="concept-ending-logo"><i></i> OPEN SIM</span><span class="concept-orbit concept-orbit-end" aria-hidden="true"></span></div></section>
  </article>`;
}

function voicesPage() {
  const stories = [
    {
      age: "20代・会社員",
      title: "たった一度の行き違いで、こんなに困るとは思いませんでした。",
      image: "assets/voice-case-01.jpg",
      alt: "仕事の合間にスマートフォンを確認する人",
      paragraphs: [
        "引っ越しをしたとき、住所変更や郵便物の転送がうまくいかず、以前の携帯料金の請求に気づくのが遅れてしまいました。",
        "気づいたときには支払いの手続きが複雑になっていて、その後、新しい携帯電話の契約も思うように進まなくなりました。",
        "仕事でもプライベートでもスマホは必要ですし、誰かの名義を借りて契約するのも不便だと思っていました。",
        "OPEN SIMを知って、自分の状況について相談しながら、新しい通信サービスを検討できたことが本当に助かりました。",
        "今は自分のスマホで仕事の連絡も日常の手続きもできています。これからは毎月の支払いもしっかり管理していきたいです。"
      ]
    },
    {
      age: "30代・主婦",
      title: "子どものことを優先しながら、自分の生活も大切にしたい。",
      image: "assets/voice-case-02.jpg",
      alt: "家族や友人とスマートフォンを見る人たち",
      paragraphs: [
        "子どもを育てながら働いていると、毎月の出費は本当にいろいろあります。",
        "保育料や食費、学校に必要なもの。急な出費もあるので、携帯料金まで高くなると正直かなり厳しいです。",
        "以前は契約できる通信サービスが限られていて、月額料金が高くても仕方ないと思っていました。",
        "でも、スマホは仕事の連絡にも、子どもの学校からの連絡にも必要なものです。",
        "OPEN SIMなら、無理のない料金と自分に合った支払い方法を検討できるので、少し気持ちに余裕ができました。",
        "子どもとの時間も大切にしながら、これからの生活を少しずつ整えていきたいと思っています。"
      ]
    },
    {
      age: "40代・パート勤務",
      title: "今の生活に合った働き方でも、安心してスマホを持ちたい。",
      image: "assets/voice-case-03.jpg",
      alt: "自宅でスマートフォンを使う人",
      paragraphs: [
        "家族のことや子どもの世話があるので、フルタイムで働くのはなかなか難しい状況です。",
        "仕事の時間も限られているため、毎月の収入に合わせて生活費をやりくりしています。",
        "以前、携帯電話の契約をしようとしたときにうまく進まず、どうしたらいいのか分からなくなってしまいました。",
        "スマホがないと、仕事先との連絡も、家族の急な用事への対応も難しくなります。",
        "OPEN SIMを知って、自分の状況に合った通信サービスを探せることが分かり、ほっとしました。",
        "無理のない範囲で仕事を続けながら、家族との生活も大切にしていきたいです。"
      ]
    },
    {
      age: "20代・アルバイト",
      title: "まだ若いからこそ、これからのことをちゃんと考えたい。",
      image: "assets/voice-case-04.jpg",
      alt: "外出先でスマートフォンを使う人",
      paragraphs: [
        "学校に通いながらアルバイトをして、学費と生活費を自分で払っています。",
        "最初はお金の管理もあまり上手ではなく、必要な支払いが重なったときに、クレジットカードの利用額が自分の支払える範囲を超えてしまいました。",
        "その後、支払いの遅れが発生してしまい、携帯電話の契約にも影響が出るようになりました。",
        "スマホがないと学校の連絡も、アルバイト探しも、就職活動も不便です。",
        "誰かの名義を借りることも考えましたが、本人名義ではないことで、手続きや本人確認のたびに困るのは避けたいと思っていました。",
        "OPEN SIMを知って、自分の状況に合った方法を探せることが分かりました。",
        "これからはお金の使い方も見直して、学業も仕事も、ちゃんと自分の力で続けていきたいです。"
      ]
    },
    {
      age: "50代・自営業",
      title: "人生、何が起こるか分からない。でも、ここで諦めたくない。",
      image: "assets/voice-case-05.jpg",
      alt: "これからの仕事について考える男性",
      paragraphs: [
        "以前は仕事も順調で、携帯電話の契約で困ることなんてありませんでした。",
        "ところが、思いがけない事情で収入が大きく減り、生活の立て直しを優先しなければならなくなりました。",
        "支払いが予定どおりにできなかったこともあり、その後、新しい通信サービスの契約が難しくなってしまいました。",
        "仕事を再開するにも、お客様との連絡や情報収集にも、スマホは欠かせません。",
        "家族や知人の名義を借りる方法もありますが、本人確認や契約者との関係など、何かと不便なことが多いものです。",
        "そんなときにOPEN SIMを知りました。",
        "今の自分に合った方法で通信を利用し、少しずつ生活を立て直していける。その選択肢があるだけでも、大きな安心につながりました。",
        "これからもう一度、自分の仕事を軌道に乗せていきたいと思っています。"
      ]
    }
  ];
  const storyMarkup = stories.map((story, index) => `<section class="voice-story${index % 2 ? " voice-story-reverse" : ""}"><div class="container voice-story-inner"><figure class="voice-story-image"><img src="${story.image}" alt="${story.alt}" loading="lazy"><figcaption>CASE ${String(index + 1).padStart(2, "0")}</figcaption></figure><div class="voice-story-copy"><span class="voice-case-number">CASE ${String(index + 1).padStart(2, "0")}</span><p class="voice-persona">${story.age}</p><h2>「${story.title}」</h2><div class="voice-story-prose">${story.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}</div></div></div></section>`).join("");
  return `<article class="voice-page">
    <header class="voice-hero"><div class="container voice-hero-copy"><span class="voice-eyebrow">OPEN SIM / ご利用者様の声</span><h1>ご利用者様の声</h1></div><span class="voice-hero-geometry voice-hero-geometry-a" aria-hidden="true"></span><span class="voice-hero-geometry voice-hero-geometry-b" aria-hidden="true"></span></header>
    <div class="voice-story-list">${storyMarkup}</div>
    <section class="voice-ending"><div class="container voice-ending-inner"><p>誰にでも、もう一度やり直す機会があっていい。</p><h2>通信から、日常を取り戻す。<br><em>そして、自分らしい未来へ。</em></h2><span>OPEN SIM</span></div><i class="voice-ending-geometry" aria-hidden="true"></i></section>
  </article>`;
}

function recommendPage() {
  const groups = [
    {
      heading: "契約・お支払いにお悩みの方",
      image: "assets/recommend-contract.jpg",
      alt: "街でスマートフォンを使う人",
      items: [
        ["過去の契約状況により、他社での申し込みが難しかった方", "過去の契約状況が気になる", ["以前の携帯料金のお支払いや契約状況などが理由で、新しい通信サービスの申し込みが思うように進まなかった方へ。", "通信会社によって申し込み条件や確認方法は異なります。OPEN SIMでも所定の本人確認・契約審査を行っていますので、新しい選択肢としてご検討ください。"]],
        ["思いがけない事情で、お支払いが遅れてしまった方", "予期しない事情があった", ["引っ越しによる請求書の未着や、急な出費、収入の変化など、予想していなかった出来事で支払いが遅れてしまうこともあります。", "過去の出来事だけで、これからの通信の選択肢まであきらめないでください。まずは現在の状況に合った利用方法をご確認ください。"]]
      ]
    },
    {
      heading: "毎月の負担を見直したい方",
      image: "assets/recommend-monthly.jpg",
      alt: "暮らしの中でスマートフォンを使う人たち",
      items: [
        ["毎月の通信費を、できるだけ抑えたい方", "毎月の固定費を見直したい", ["子育てや家族の生活費、学費など、毎月の支出を大切に管理したい方へ。", "OPEN SIMは、手頃で分かりやすい料金を大切にしています。毎月無理なく続けられる通信サービスを探している方におすすめです。"]],
        ["収入や生活スタイルに合わせて利用したい方", "収入や生活スタイルに合わせたい", ["アルバイトやパート、自営業など、毎月の収入や働き方が一定ではない方へ。", "クレジットカードや口座振替だけに限らず、PayPayやコンビニ払いなど、ご自身の生活スタイルに合った方法でお支払いいただけます。利用できる方法や条件をご確認のうえ、無理のない方法をお選びください。"]]
      ]
    },
    {
      heading: "自分らしい通信環境を整えたい方",
      image: "assets/recommend-communication.jpg",
      alt: "スマートフォンを囲む人たち",
      items: [
        ["自分名義のスマートフォンを利用したい方", "本人名義の通信サービスを探している", ["家族や知人の名義を借りてスマートフォンを利用していると、契約内容の確認や各種手続きで不便を感じることもあります。", "自分自身の名義で通信サービスを利用したい方も、OPEN SIMを新しい選択肢としてご検討ください。"]],
        ["仕事や就職活動のために、安定した通信環境が必要な方", "仕事・求職活動を始めたい", ["仕事の連絡や求人への応募、面接の日程調整、各種オンライン手続きなど、スマートフォンは日常生活だけでなく、働くためにも欠かせません。", "これから仕事を始めたい方や、新しい働き方に挑戦したい方の通信環境づくりをサポートします。"]]
      ]
    },
    {
      heading: "これからの可能性を広げたい方",
      image: "assets/recommend-possibilities.jpg",
      alt: "これからの暮らしを思い描きながらスマートフォンを使う人",
      featured: true,
      items: [
        ["毎月の利用とお支払いを、着実に積み重ねていきたい方", "安定した利用習慣をつくりたい", ["これからの生活を整えるために、毎月の支出を管理し、安定した利用習慣を身につけたい方へ。", "OPEN SIMは、継続的な利用と適切なお支払いを大切にしています。日々の積み重ねを、これからの信頼と新しい選択肢につなげていくことを目指します。"]],
        ["将来、より幅広い通信サービスを選べるようになりたい方", "もっと自由に通信を選びたい", ["今は自分に合った通信サービスを利用しながら、将来はもっと自由に通信会社やプランを選びたい。", "毎月の料金を無理なく支払い、利用を継続することは、ご自身の利用実績を積み重ねることにつながります。その経験が将来、より幅広い通信サービスを検討する際の一歩となるよう、OPEN SIMは長く安心して利用できる環境を目指しています。", "※通信料金のお支払いが信用情報機関に登録されるかどうかは契約内容によって異なります。信用情報の改善や、将来の他社サービスの契約を保証するものではありません。"]]
      ]
    }
  ];
  const groupMarkup = groups.map((group, groupIndex) => `<section id="recommend-${groupIndex + 1}" class="recommend-group${group.featured ? " recommend-group-featured" : ""}"><div class="container"><div class="recommend-group-heading"><span class="recommend-section-index">${String(groupIndex + 1).padStart(2, "0")}</span><h2>${group.heading}</h2></div><div class="recommend-group-grid"><figure class="recommend-image"><img src="${group.image}" alt="${group.alt}" loading="lazy"><span class="recommend-image-ring" aria-hidden="true"></span></figure><div class="recommend-cards">${group.items.map(([title, short, paragraphs], itemIndex) => `<article class="recommend-card"><span class="recommend-card-number">${String(groupIndex * 2 + itemIndex + 1).padStart(2, "0")}</span><p class="recommend-card-short">${short}</p><h3>${title}</h3><div>${paragraphs.map(paragraph => `<p${paragraph.startsWith("※") ? ' class="recommend-disclaimer"' : ""}>${paragraph}</p>`).join("")}</div></article>`).join("")}</div></div></div></section>`).join("");
  return `<article class="recommend-page"><header class="recommend-hero"><div class="container recommend-hero-copy"><span class="recommend-eyebrow">OPEN SIM</span><h1>今のあなたに合った通信から、<br>これからの暮らしを整える。</h1><div class="recommend-intro"><p>毎日の生活に欠かせないスマートフォン。</p><p>しかし、過去の契約状況やお支払いの事情、家族や仕事の環境によって、通信サービスの利用に悩むこともあります。</p><p>OPEN SIMは、一人ひとりの状況に寄り添い、無理なく使い続けられる通信サービスを目指しています。</p><p>今の暮らしに合った通信を、ここから始めてみませんか。</p></div></div><span class="recommend-hero-geometry recommend-hero-geometry-a" aria-hidden="true"></span><span class="recommend-hero-geometry recommend-hero-geometry-b" aria-hidden="true"></span></header><section class="recommend-index"><div class="container"><h2>OPEN SIMは、こんな方におすすめです。</h2><nav aria-label="おすすめの内容">${groups.map((group, index) => `<a data-section-link href="#recommend-${index + 1}"><span>${String(index + 1).padStart(2, "0")}</span>${group.heading}<b aria-hidden="true">↓</b></a>`).join("")}</nav></div></section>${groupMarkup}<section class="recommend-closing"><div class="container recommend-closing-inner"><span class="recommend-eyebrow">OPEN SIM</span><h2>今の状況だけで、<br>これからの可能性をあきらめない。</h2><p>通信をもう一度、あたりまえに。</p><p>毎月の利用とお支払いを一つずつ積み重ねながら、自分らしい暮らしへ。</p><p>OPEN SIMは、あなたの「これから」を通信から支えていきます。</p><a class="button button-primary" data-route href="${routeHref("/application/preparation/")}">OPEN SIMのサービス・お申し込み条件を確認する <span aria-hidden="true">→</span></a><span class="recommend-closing-circle" aria-hidden="true"></span></div></section></article>`;
}

function coveragePage() {
  const factors = [
    ["ご利用場所", "建物内、地下、山間部などでは電波が届きにくい場合があります。", "場所"],
    ["時間帯・混雑状況", "利用者が集中する時間帯などは、通信速度が低下する場合があります。", "時間"],
    ["端末の性能", "スマートフォンの対応周波数帯や性能によって通信状況が異なります。", "端末"],
    ["電波環境", "周囲の建物や地形などの影響を受けることがあります。", "環境"]
  ].map(([title, text, mark]) => `<article class="coverage-factor"><span aria-hidden="true">${mark}</span><h3>${title}</h3><p>${text}</p></article>`).join("");
  const faqs = [
    ["5Gを利用するために追加申込は必要ですか？", "追加のお申し込みは不要です。5G対応端末を5G対応エリアでご利用いただくと、5G通信をご利用いただけます。"],
    ["5G対応端末なら、いつでも5Gで接続できますか？", "場所や電波状況、ネットワークの混雑状況などによって、4Gで接続する場合があります。"],
    ["ドコモのスマートフォンは利用できますか？", "端末のSIMロック状態や対応周波数帯、SIMタイプなどの確認が必要です。対応端末の条件をご確認ください。"],
    ["サービスエリア内なのにつながりにくいのはなぜですか？", "建物や地形、時間帯、ネットワークの混雑などが影響する場合があります。エリア内でも場所によって電波が届きにくいことがあります。"],
    ["通信速度はどのくらいですか？", "通信速度は、ご利用場所や時間帯、電波状況、ネットワークの混雑状況、端末の性能などによって変動し、一定の速度を保証するものではありません。"]
  ].map(([question, answer]) => `<details class="coverage-faq"><summary>${question}</summary><p>${answer}</p></details>`).join("");
  return `<article class="coverage-page">
    <section class="coverage-network"><div class="container"><div class="coverage-section-heading"><span class="coverage-eyebrow">NETWORK</span><h2>4Gも、5Gも。快適な通信を。</h2><p>OPEN SIMは、NTTドコモの通信ネットワークを利用し、4G LTEおよび5Gによるデータ通信に対応しています。</p><p>5G対応端末をご利用の場合、5G対応エリア内で5G通信をご利用いただけます。別途お申し込みいただく必要はありません。</p><p>なお、5G対応端末をご利用の場合でも、場所や電波状況、ネットワークの混雑状況などによって、4Gで接続することがあります。</p></div><div class="coverage-network-cards"><article class="coverage-network-card coverage-card-4g"><span class="coverage-network-number">4G LTE</span><h3>日常の通信を幅広くサポート</h3><p>Web閲覧、SNS、動画視聴など</p><i aria-hidden="true"></i></article><article class="coverage-network-card coverage-card-5g"><span class="coverage-network-number">5G</span><h3>対応エリアで5G通信</h3><p>5G対応端末なら追加申込不要</p><i aria-hidden="true"></i></article></div></div></section>
    <section id="coverage-area" class="coverage-area"><div class="container coverage-area-inner"><div class="coverage-area-copy"><span class="coverage-eyebrow">AREA</span><h2>ご利用になる場所の<br>対応状況を確認。</h2><p>OPEN SIMは、NTTドコモのサービスエリアに対応した通信ネットワークを利用しています。</p><p>ご自宅や職場、よく訪れる場所などで通信をご利用いただけるか、事前にサービスエリアをご確認ください。</p><a class="coverage-map-link" href="https://www.docomo.ne.jp/area/" target="_blank" rel="noopener noreferrer"><span><strong>NTTドコモ サービスエリア</strong><small>4G・5Gの対応エリアを、NTTドコモ公式サイトでご確認いただけます。</small></span><b aria-hidden="true">↗</b></a><small class="coverage-caution">※サービスエリア内であっても、建物の中や地下、山間部など、場所によって電波が届きにくい場合があります。</small></div><div class="coverage-map-visual" aria-hidden="true"><div class="coverage-network-orbit"><span class="coverage-network-core">4G<br>5G</span><i class="coverage-network-node coverage-network-node-a"></i><i class="coverage-network-node coverage-network-node-b"></i><i class="coverage-network-node coverage-network-node-c"></i></div><span class="coverage-map-caption">NTT DOCOMO NETWORK</span></div></div><span class="coverage-geometry coverage-geometry-area" aria-hidden="true"></span></section>
    <section class="coverage-quality"><div class="container coverage-quality-inner"><div class="coverage-quality-heading"><span class="coverage-eyebrow">NETWORK QUALITY</span><h2>通信速度は、利用環境によって変わります。</h2><p>通信速度や接続状況は、ご利用になる場所や時間帯、周辺の電波状況、ネットワークの混雑状況、端末の性能などによって<span class="coverage-no-break">変動します。</span></p><p>そのため、常に一定の通信速度や通信品質を保証するものではありません。</p></div><div class="coverage-factor-grid">${factors}</div></div><span class="coverage-geometry coverage-geometry-quality" aria-hidden="true"></span></section>
    <section id="coverage-devices" class="coverage-devices"><div class="container coverage-devices-inner"><div class="coverage-device-visual"><img src="https://images.unsplash.com/photo-1758274252144-6421f856e770?auto=format&fit=crop&fm=jpg&q=85&w=1200" alt="スマートフォンを手に持つ人" loading="lazy"><span class="coverage-geometry coverage-geometry-device" aria-hidden="true"></span></div><div class="coverage-device-copy"><span class="coverage-eyebrow">DEVICE COMPATIBILITY</span><h2>今お使いの<span class="coverage-no-break">スマートフォン</span>で。</h2><p>OPEN SIMをご利用いただくには、サービスに対応したSIMフリー端末、またはSIMロックが解除された端末が必要です。</p><p>また、端末によって対応する周波数帯や通信方式が異なります。ご利用前に、端末の対応状況をご確認ください。</p><ul class="coverage-check-list"><li>SIMフリー端末、またはSIMロック解除済み端末であること</li><li>OPEN SIMのSIMタイプに対応していること</li><li>ご利用端末が必要な通信方式・周波数帯に対応していること</li></ul><a class="button button-secondary" data-route href="${routeHref("/support/contact/")}">対応端末について確認する <span aria-hidden="true">→</span></a></div></div></section>
    <section class="coverage-setup"><div class="container"><div class="coverage-section-heading"><span class="coverage-eyebrow">START GUIDE</span><h2>設定を済ませて、通信をスタート。</h2><p>SIMカードまたはeSIMの設定を行い、必要に応じてAPN設定を済ませることで、通信をご利用いただけます。</p><p>設定方法は、ご利用の端末やSIMの種類によって異なります。</p></div><div class="coverage-steps"><article><span>01</span><h3>SIMカード・eSIMを準備</h3><p>お申し込みいただいたSIMを端末に設定します。</p></article><article><span>02</span><h3>必要な初期設定を行う</h3><p>端末に応じてAPN設定などを行います。</p></article><article><span>03</span><h3>通信を利用開始</h3><p>設定完了後、インターネット接続をご確認ください。</p></article></div><div class="coverage-setup-links"><a data-route href="${routeHref("/plans/sim-card/")}">SIMカードの設定方法 <b aria-hidden="true">→</b></a><a data-route href="${routeHref("/plans/esim/")}">eSIMの設定方法 <b aria-hidden="true">→</b></a><a data-route href="${routeHref("/support/apn/")}">APN設定について <b aria-hidden="true">→</b></a></div></div></section>
    <section class="coverage-faq-section"><div class="container coverage-faq-inner"><div class="coverage-faq-heading"><span class="coverage-eyebrow">FAQ</span><h2>通信についてのよくある質問</h2></div><div class="coverage-faq-list">${faqs}</div></div></section>
  </article>`;
}

function featuresPage() {
  const features = [
    {
      number: "01", pretitle: "過去の契約状況により、他社での契約が難しかった方にも。",
      title: "過去の契約履歴は問いません。", subtitle: "どなたにも、お申し込みのチャンスを。",
      text: ["過去の契約状況に不安がある方でも、ご本人確認が完了すれば、OPEN SIMは新たなスマホ利用の選択肢を提供します。"],
      image: "assets/features-01.jpg.png", alt: "スマートフォンと書類を手にする女性"
    },
    {
      number: "02", pretitle: "他社と変わらない、手頃な料金でスマホを利用。",
      title: "毎月の負担を、もっと軽やかに。", subtitle: "無理なく続けられる料金で、スマホを。",
      text: ["スマートフォンの契約先が限られてしまい、料金の負担が大きくなっている方にも、OPEN SIMは手頃な価格でスマホを提供します。", "契約のしやすさだけでなく、毎月無理なく使い続けられる料金を大切にしています。"],
      image: "https://images.unsplash.com/photo-1758274252144-6421f856e770?auto=format&fit=crop&fm=jpg&q=85&w=1400", alt: "明るい屋外のカフェでスマートフォンを使う女性"
    },
    {
      number: "04", pretitle: "全国に広がるドコモの通信エリア。",
      title: "つながる安心を、いつものスマホに。", subtitle: "ドコモ回線で、毎日の行動範囲を支える。",
      text: ["OPEN SIMは、ドコモの通信ネットワークを利用したMVNOサービスです。ドコモの通信エリアで、通話やインターネットをご利用いただけます。", "自宅や職場、外出先でも、対応エリア内ならいつものスマートフォンをそのまま利用できます。移動の多い方にも心強い通信環境を支えます。", "※通信エリアや通信状況は、場所・建物・端末などの条件によって異なります。"],
      image: "assets/features-04-network.png", alt: "スマートフォンを見て喜ぶ女性"
    },
    {
      number: "05", pretitle: "店舗でも、オンラインでも充実したサポート。",
      title: "はじめてでも、安心して。", subtitle: "お申し込みから、ご利用中のお困りごとまで。",
      text: ["お申し込み方法から初期設定、ご利用開始後のお困りごとまで。OPEN SIMは、店舗でもオンラインでもサポートします。", "スマートフォンの契約や設定に慣れていない方も、安心してご利用いただける環境を目指しています。"],
      image: "assets/features-05-support.png", alt: "OPEN SIMのサポートをスマートフォンで確認する人"
    }
  ];
  const timeline = [
    ["ご利用開始", "1,980"], ["6か月後", "1,680"], ["1年後", "1,380"]
  ].map(([label, price], index) => `<div class="price-step"><span class="price-step-label">${label}</span><strong>${price}</strong><span class="price-step-unit">円 / 月</span>${index < 2 ? '<i class="price-step-arrow" aria-hidden="true">→</i>' : ""}</div>`).join("");
  return `<article class="features-page">
    <header class="features-hero"><div class="container features-hero-copy"><span class="features-kicker">OPEN SIM FEATURES</span><h1>あなたに合った、<br>新しい通信のかたち。</h1><h2>これからの毎日に、安心して使えるスマホを。</h2><p>過去の契約状況やお支払いへの不安、毎月の料金。OPEN SIMは、一人ひとりの状況に寄り添い、無理なく使い続けられる通信サービスを提供します。</p></div><figure class="features-hero-image"><img src="assets/features-hero-consultation.png" alt="窓口で書類を手渡すスタッフ" loading="lazy"></figure><span class="features-hero-orbit" aria-hidden="true"></span></header>
    <section class="feature-story-section"><div class="container"><div class="feature-story-row"><figure class="feature-story-image"><img src="${features[0].image}" alt="${esc(features[0].alt)}" loading="lazy"></figure><div class="feature-story-copy"><span class="feature-story-number">01</span><p class="feature-story-pretitle">${features[0].pretitle}</p><h2>${features[0].title}</h2><h3>${features[0].subtitle}</h3><p>${features[0].text[0]}</p></div></div></div></section>
    <section class="monthly-feature"><div class="container monthly-inner"><div class="monthly-copy"><span class="feature-story-number">02</span><p class="feature-story-pretitle">他社と変わらない、手頃な料金でスマホを利用。</p><h2>毎月の負担を、<br>もっと軽やかに。</h2><h3>無理なく続けられる料金で、スマホを。</h3><p>スマートフォンの契約先が限られてしまい、料金の負担が大きくなっている方にも、OPEN SIMは手頃な価格でスマホを提供します。</p><p>契約のしやすさだけでなく、毎月無理なく使い続けられる料金を大切にしています。</p></div><div class="monthly-price"><span>OPEN SIM MONTHLY PLAN</span><small>OPEN SIM 3GBプラン</small><strong>1,980</strong><b>円 / 月</b><p>手頃な料金で、毎日のスマホ利用を。</p><a class="monthly-plan-link" data-route href="${routeHref("/plans/")}">料金プランを確認する</a></div></div><span class="monthly-circle" aria-hidden="true"></span></section>
    <section class="continuity-section"><div class="container"><div class="feature-section-heading"><span class="feature-story-number">03</span><p class="feature-story-pretitle">継続利用で、毎月の料金がお得に。</p><h2>続けるほど、うれしい。</h2><h3>長く使うほど、毎月の負担を軽減。</h3></div><div class="price-timeline">${timeline}</div><p class="timeline-caption">継続利用に応じて、月額料金がお得になります！</p><p class="timeline-offer-note">新規のお客様は、各データ容量プランでご利用開始から6か月間、月額料金が300円割引になります。料金の推移は、3GBプランの場合、ご利用開始時1,980円、6か月後1,680円、1年後1,380円です。</p><figure class="continuity-note continuity-image"><img src="assets/continuity-future.png" alt="毎月の積み重ねが、これからの可能性に。OPEN SIMは、その一歩を長く支えていきます。" loading="lazy"></figure></div></section>
    <section class="feature-story-section feature-story-soft"><div class="container"><section class="feature-story-row feature-story-reverse"><figure class="feature-story-image"><img src="${features[2].image}" alt="${esc(features[2].alt)}" loading="lazy"></figure><div class="feature-story-copy"><span class="feature-story-number">04</span><p class="feature-story-pretitle">${esc(features[2].pretitle)}</p><h2>${esc(features[2].title)}</h2><h3>${esc(features[2].subtitle)}</h3><p>${esc(features[2].text[0])}</p></div></section><section class="feature-story-row"><figure class="feature-story-image"><img src="${features[3].image}" alt="${esc(features[3].alt)}" loading="lazy"></figure><div class="feature-story-copy"><span class="feature-story-number">05</span><p class="feature-story-pretitle">${esc(features[3].pretitle)}</p><h2>${esc(features[3].title)}</h2><h3>${esc(features[3].subtitle)}</h3>${features[3].text.map(paragraph => `<p>${esc(paragraph)}</p>`).join("")}</div></section></div></section>
    <section class="mvno-section"><div class="container mvno-inner"><div class="mvno-copy"><span class="feature-story-number">06</span><p class="feature-story-pretitle">なぜ、手頃な料金で提供できるのか。</p><h2>回線をまとめて調達し、<br>手頃な料金に。</h2><p>OPEN SIMは、通信会社から回線を調達してサービスを提供するMVNOです。</p><p>回線をまとめて調達することで生まれるコストメリットを活かし、お客さまに手頃な料金でご利用いただけるサービスを目指しています。</p></div><figure class="mvno-visual mvno-photo"><img src="assets/features-06-mvno.png" alt="スタッフがお客様に料金資料を説明する様子" loading="lazy"></figure></div></section>
  </article>`;
}

function plansIndexPage() {
  const items = [
    { data:"3GB", name:"ライト", theme:"light", title:"番号の維持にちょうどいい\nお手軽プラン", body:"通話やSMSが中心で、データのご利用が少ない方に。コストを抑えて、番号をしっかりキープできます。", detail:"必要な通信容量を、手頃な月額料金で。電話番号の維持を中心に、スマートフォンをシンプルに利用したい方におすすめです。", price:"1,650", ex:"1,500", icon:"<svg viewBox='0 0 100 100' aria-hidden='true'><rect x='28' y='10' width='43' height='78' rx='9'/><path d='M42 18h15M45 78h10'/><circle cx='71' cy='34' r='17'/><path d='M67 27c-3 1-4 4-3 8 2 6 7 11 13 13 4 1 7 0 8-3l-5-5-5 2-5-5 2-5z'/></svg>" },
    { data:"30GB", name:"スタンダード", theme:"standard", title:"日常使いにぴったりの\nバランスプラン", body:"ご自宅や職場のWi-Fiをメインに使いながら、外出時も無理なく使える定番のプランです。", detail:"自宅や職場ではWi-Fiを利用し、外出先ではSNSや地図、Web閲覧などを楽しむ方に。毎日の利用にちょうどいいデータ容量です。", price:"2,750", ex:"2,500", icon:"<svg viewBox='0 0 100 100' aria-hidden='true'><path d='M10 47 46 17l36 30v37H22V47'/><path d='M33 46c8-8 20-8 28 0M39 53c5-5 12-5 17 0M45 60c2-2 4-2 6 0'/><rect x='62' y='52' width='31' height='25' rx='3'/><path d='M58 82h39'/></svg>" },
    { data:"50GB", name:"大容量", theme:"large", title:"動画も外出時も\nたっぷり使えるプラン", body:"動画視聴やSNS、外出先でのデータ利用が多い方に。容量を気にせず、快適にお使いいただけます。", detail:"外出先でも動画やSNSをよく利用する方におすすめ。データ容量にゆとりを持って、場所を選ばずスマートフォンを使いたい方に適したプランです。", price:"3,850", ex:"3,500", icon:"<svg viewBox='0 0 100 100' aria-hidden='true'><rect x='12' y='25' width='55' height='42' rx='8'/><path d='m35 36 17 10-17 10z'/><path d='M74 27v17M66 35h16M82 52v13M76 58h12'/><path d='M18 81h39'/></svg>" },
    { data:"100GB", name:"大容量・安心", theme:"max", badge:"たっぷり安心", title:"いつでもたっぷり、\n安心の大容量プラン", body:"動画視聴やオンライン会議、外出先でのテザリングなど、大容量の通信も余裕で使えます。「足りなくなる不安なく使いたい」という方におすすめです。", detail:"動画視聴やオンラインサービスを日常的に利用する方、外出先での通信が多い方に。毎月100GBの大容量で、通信量に余裕を持って使いたい方におすすめです。", price:"4,510", ex:"4,100", icon:"<svg viewBox='0 0 100 100' aria-hidden='true'><ellipse cx='45' cy='23' rx='29' ry='11'/><path d='M16 23v43c0 6 13 11 29 11s29-5 29-11V23M16 44c0 6 13 11 29 11s29-5 29-11'/><circle cx='76' cy='69' r='17'/><path d='M76 59v20M67 69h18'/></svg>" }
  ];
  const cards = items.map(item=>`<article class="plan-overview-card plan-overview-${item.theme}">${item.badge?`<span class="plan-overview-badge">${item.badge}</span>`:""}<div class="plan-overview-top"><strong>${item.data}</strong><span>プラン</span></div><div class="plan-overview-visual">${item.icon}</div><div class="plan-overview-copy"><span class="plan-overview-name">${item.name}</span><h2>${item.title.replace("\n","<br>")}</h2><p class="plan-overview-body">${item.body}</p><p class="plan-overview-detail">${item.detail}</p><div class="plan-overview-price"><strong>${item.price}<small>円</small></strong><span>月額（税込）</span><small>税抜 ${item.ex}円</small></div></div></article>`).join("");
  return `<article class="plans-overview-page"><header class="plans-overview-hero"><div class="container"><span class="plans-overview-eyebrow">OPEN SIM / PLAN</span><h1>ライフスタイルに合わせて選べる<br class="plans-overview-desktop-break">4つのプラン</h1><p>番号の維持からたっぷり使いたい方まで、<br class="plans-overview-desktop-break">使い方に合わせてぴったりのデータ容量をお選びいただけます。</p></div><span class="plans-overview-wave plans-overview-wave-a" aria-hidden="true"></span><span class="plans-overview-wave plans-overview-wave-b" aria-hidden="true"></span></header><section class="plans-overview-section"><div class="container"><div class="plan-overview-grid">${cards}</div><p class="plans-overview-caption">表示価格は1回線あたりの月額料金です。</p><div class="plans-overview-detail-cta"><a data-route href="${routeHref("/plans/detail/")}"><span><strong>料金プラン詳細・その他の料金</strong><small>通話・SMSの料金、データ追加、有料オプション、初期費用などの詳細はこちら</small></span><b aria-hidden="true">›</b></a><p>月額料金の内訳や、各種料金・ご利用条件をご確認いただけます。</p></div><div class="plans-overview-features"><div><span class="plans-overview-feature-icon" aria-hidden="true">☎</span><span><strong>選べる通話オプション</strong><small>5分・10分・かけ放題</small></span></div><div><span class="plans-overview-feature-icon" aria-hidden="true">◉</span><span><strong>留守番電話</strong><small>オプション</small></span></div><div><span class="plans-overview-feature-icon" aria-hidden="true">＋</span><span><strong>データの追加購入OK</strong><small>1GB：税込550円</small></span></div><div><span class="plans-overview-feature-icon" aria-hidden="true">▦</span><span><strong>SIM／eSIM 対応</strong><small>ドコモ回線・au回線</small></span></div></div></div></section></article>`;
}

function plansPage() {
  const plans = [
    ["3GB", "1,500", "1,650", "少量のデータ通信に"],
    ["30GB", "2,500", "2,750", "日常使いに"],
    ["50GB", "3,500", "3,850", "動画・SNSをよく使う方に"],
    ["100GB", "4,100", "4,510", "大容量通信を利用する方に"]
  ];
  const callOptions = [
    ["加入しない", 0], ["5分かけ放題", 550], ["10分かけ放題", 1045], ["FULLかけ放題", 2970]
  ].map(([name, amount]) => `<option value="${amount}">${name}　${amount === 0 ? "¥0" : `¥${Number(amount).toLocaleString("ja-JP")}`}（税込）</option>`).join("");
  const optionChecks = [["留守番電話",385],["割り込み電話着信",275]].map(([name, amount], index) => `<label class="price-check-option"><input type="checkbox" data-fee-option value="${amount}" ${index === 0 ? "" : ""}><span>${name}</span><b>¥${amount} / 月</b></label>`).join("");
  const faqs = [
    ["月額料金はいつから発生しますか？", "SIMカードは開通完了日、eSIMは発行完了日から月額料金が発生します。"],
    ["月の途中で契約した場合、日割り計算されますか？", "初月の月額基本料金は日割り計算されず、1か月分の料金がかかります。"],
    ["解約月の料金はどうなりますか？", "解約月の月額基本料金は1か月分の料金がかかります。"],
    ["通話料は月額基本料金に含まれていますか？", "国内通話料は月額基本料金に含まれていません。通話定額オプションに加入していない場合、利用時間に応じて料金がかかります。"],
    ["データ容量が足りなくなった場合、追加購入できますか？", "1GB単位で追加購入できます。追加したデータの有効期限は購入当月末日までで、翌月への繰り越しはできません。"],
    ["プラン変更はいつから適用されますか？", "毎月1日から19日までにお申し込みいただくと、次月1日から適用されます。変更のお申し込みは月1回までです。"],
    ["SIMカードを再発行する場合、費用はいくらですか？", "音声SIMは3,300円、データSIMは2,200円です。eSIMの再発行は年間3回まで無料、4回目以降は1,100円です。"],
    ["初回請求には何が含まれますか？", "登録事務手数料やSIMカード発行手数料などの初期費用に加え、初月の月額基本料金、選択した有料オプション料金、その他の利用料金が含まれます。"],
    ["利用できる支払い方法は何ですか？", "クレジットカード、口座振替、PayPay、コンビニ払いをご案内しています。利用できる料金や条件は、お申し込み前にご確認ください。"]
  ].map(([q,a]) => `<details class="price-faq"><summary>${q}</summary><p>${a}</p></details>`).join("");
  const table = (headers, rows, className = "") => `<div class="price-table-wrap"><table class="price-table ${className}"><thead><tr>${headers.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const anchors = [["月額料金","price-monthly"],["通話・SMS","price-calls"],["オプション","price-options"],["データ通信","price-data"],["初期費用","price-initial"],["各種手数料","price-fees"],["お支払い","price-payment"]].map(([label,id])=>`<a data-section-link href="#${id}">${label}</a>`).join("");
  return `<article class="plans-page">
    <header class="plans-hero"><div class="container plans-hero-inner"><span class="plans-eyebrow">OPEN SIM / PRICE</span><h1>料金プラン詳細</h1><p>毎月の基本料金から、通話料・オプション・初期費用まで、OPEN SIMの料金をご案内します。</p><div class="plans-hero-capacities">${plans.map(([name])=>`<span>${name}</span>`).join("")}</div><p class="plans-hero-caption">データ容量から選べる4つのプラン</p></div><i class="plans-geometry plans-geometry-hero" aria-hidden="true"></i><i class="plans-geometry plans-geometry-hero-small" aria-hidden="true"></i></header>
    <nav class="plans-anchor-nav" aria-label="料金ページ内メニュー"><div class="container">${anchors}</div></nav>
    <section id="price-monthly" class="plans-section plans-monthly"><div class="container"><div class="plans-section-heading"><span class="plans-eyebrow">MONTHLY PLAN</span><h2>月額基本料金</h2><p>ご利用スタイルに合わせて、データ容量をお選びいただけます。</p></div><h3 class="plans-subheading">月額料金一覧</h3>${table(["プラン","税抜","税込"],plans.map(([name,ex,inc])=>[name,`¥${ex}`,`¥${inc}`]),"price-monthly-table")}<div class="price-included-grid"><article><h3><span>✓</span> 基本料金に含まれる</h3><ul><li>月間データ通信容量</li><li>テザリング</li></ul></article><article><h3><span>＋</span> 別途料金が発生</h3><ul><li>国内通話</li><li>SMS送信</li><li>留守番電話</li><li>国際ローミング等</li></ul></article></div></div><i class="plans-geometry plans-geometry-monthly" aria-hidden="true"></i></section>
    <section class="plans-section plans-simulator"><div class="container"><div class="plans-section-heading"><span class="plans-eyebrow">MONTHLY PRICE SIMULATOR</span><h2>月々のお支払いイメージ</h2><p>プランとオプションを選択して、月額料金を確認できます。</p></div><div class="price-simulator"><div class="price-simulator-controls"><label><span>① データプラン</span><select data-plan-fee>${plans.map(([name,,inc])=>`<option value="${inc.replace(/,/g, "")}">${name}　¥${inc}（税込）</option>`).join("")}</select></label><label><span>② 通話オプション</span><select data-call-fee>${callOptions}</select></label><fieldset><legend>③ その他のオプション</legend>${optionChecks}</fieldset></div><div class="price-simulator-total"><span>選んだプラン・オプションの月額合計（税込・概算）</span><strong>¥<b data-total-fee>1,650</b></strong><p>月額基本料金 + 選択した月額オプション</p><button type="button" class="price-reset" data-price-reset>選択内容をリセット</button></div></div><p class="plans-footnote">※ 選択した月額料金の合計目安です。通話料・SMS通信料などの従量料金、制度料金、個別手数料、初期費用は含みません。実際のお支払い額は、ご利用状況により異なります。割り込み電話着信は開始月の日割り計算があるため、通常月の金額を表示しています。</p></div></section>
    <section id="price-calls" class="plans-section plans-calls"><div class="container"><div class="plans-section-heading"><span class="plans-eyebrow">CALL &amp; SMS</span><h2>通話料・SMS通信料</h2><p>通話定額オプションに加入していない場合、国内通話は利用時間に応じた従量課金となります。</p></div><div class="price-call-feature"><span>DOMESTIC CALL</span><strong>¥24 <small>/ 30秒（税込）</small></strong><p>国内通話料金</p></div>${table(["項目","税抜","税込"],[["通常の国内通話 / 30秒","¥22","¥24"],["デジタル通信 / 30秒","¥50","¥55"]])}<p class="plans-footnote">※ 指定番号・特殊番号への通話は、通常の国内通話料金が適用されない場合があります。</p><div class="plans-two-column"><article class="price-info-card"><span class="price-card-index">SMS</span><h3>SMS料金</h3>${table(["項目","料金","備考"],[["国内SMS送信","¥5.5～35 / 回","送信文字数等により異なります"],["国際SMS送信","¥100～500 / 回","消費税対象外"],["SMS受信","¥0","国内滞在時無料"],["海外SMS","不対応","海外滞在中は送受信できません"]])}</article><article class="price-info-card"><span class="price-card-index">WORLD</span><h3>国際通話料金</h3><p>国・地域によって通話料金が異なります。日本国内から海外へ発信する場合の料金です。</p><div class="price-country-list"><div><span>中国</span><b>¥250 / 30秒</b></div><div><span>台湾</span><b>¥250 / 30秒</b></div><div><span>香港</span><b>¥250 / 30秒</b></div><div><span>ベトナム</span><b>¥250 / 30秒</b></div><div><span>アメリカ</span><b>¥300 / 30秒</b></div><div><span>インド</span><b>¥250 / 30秒</b></div><div><span>スリランカ</span><b>¥250 / 30秒</b></div><div><span>ネパール</span><b>¥250 / 30秒</b></div><div><span>その他の国・地域</span><b>要確認</b></div></div><p class="plans-footnote">※ 国際通話料金の消費税区分は確認中です。その他の国・地域の料金はお問い合わせください。</p></article></div></div></section>
    <section id="price-options" class="plans-section plans-options"><div class="container"><div class="plans-section-heading"><span class="plans-eyebrow">OPTION</span><h2>有料オプション</h2><p>通話の使い方や必要なサービスに合わせて、オプションをお選びいただけます。</p></div><div class="price-option-grid"><article><span>通話オプション</span><h3>5分かけ放題</h3><strong>¥550 <small>/ 月（税込）</small></strong><p>1回あたり5分以内の国内通話を対象とする定額オプション。</p></article><article><span>通話オプション</span><h3>10分かけ放題</h3><strong>¥1,045 <small>/ 月（税込）</small></strong><p>1回あたり10分以内の国内通話を対象とする定額オプション。</p></article><article><span>通話オプション</span><h3>FULLかけ放題</h3><strong>¥2,970 <small>/ 月（税込）</small></strong><p>国内通話を定額で利用できるオプション。</p></article><article><span>電話サービス</span><h3>留守番電話</h3><strong>¥385 <small>/ 月（税込）</small></strong><p>留守番電話サービスをご利用いただけます。</p></article><article><span>電話サービス</span><h3>割り込み電話着信</h3><strong>¥275 <small>/ 月（税込）</small></strong><p>通話中の着信に対応するためのオプションです。</p></article></div><details class="price-rules"><summary>ご利用開始・解約時の料金ルール</summary><div class="price-rules-content">${table(["オプション","ご利用開始月","解約月"],[["通話定額","1か月分の料金","月末解約"],["留守番電話","1か月分の料金","1か月分の料金"],["割り込み電話着信","日割り計算","1か月分の料金"]])}</div></details></div><i class="plans-geometry plans-geometry-options" aria-hidden="true"></i></section>
    <section id="price-data" class="plans-section plans-data"><div class="container"><div class="price-data-panel"><div><span class="plans-eyebrow">DATA CHARGE</span><h2>データが足りなくなったら、追加購入。</h2><p>月間データ容量を超えて利用したい場合は、データチャージをご利用いただけます。</p><ul><li>1GB単位で購入</li><li>購入当月末日まで有効</li><li>翌月への繰り越し不可</li></ul><p class="price-data-detail">データ容量が足りなくなった場合は、1GB単位で追加購入できます。追加したデータの有効期限は購入当月末日までとなり、翌月への繰り越しはできません。</p></div><div class="price-data-amount"><span>追加データ 1GB</span><strong>¥550</strong><small>税込 / 1回</small></div></div></div></section>
    <section id="price-initial" class="plans-section plans-initial"><div class="container"><div class="plans-section-heading"><span class="plans-eyebrow">INITIAL COST</span><h2>初期費用・初回請求</h2><p>お申し込み時にかかる費用と、初回請求に含まれる内容をご確認いただけます。</p></div><h3 class="plans-subheading">初期費用一覧</h3>${table(["項目","税込金額","発生条件"],[["登録事務手数料","¥3,300","新規契約時"],["SIMカード発行手数料","¥2,200","SIMカードを選択した場合"],["eSIM発行／登録手数料","要確認","eSIMを選択した場合"],["送料・配送手数料","¥880（要確認）","SIMカードの配送がある場合"],["端末代金","要確認","端末を購入する場合"]])}<div class="plans-subsection-heading"><span class="plans-eyebrow">FIRST BILL</span><h3>初回請求に含まれる費用</h3></div><div class="price-invoice-steps"><article><b>01</b><h4>初期費用</h4><p>登録事務手数料 ¥3,300<br>SIMカード発行料 ¥2,200<br>送料（発生する場合） ¥880</p></article><article><b>02</b><h4>初月の月額基本料金</h4><p>日割り計算なし。1か月分満額請求。</p></article><article><b>03</b><h4>選択した有料オプション</h4><p>オプションごとの課金ルールに応じて加算。</p></article><article><b>04</b><h4>従量料金・その他費用</h4><p>通話料・SMS料金など、発生した場合に加算。</p></article></div><p class="price-invoice-note">初回のご請求には、登録事務手数料やSIMカード発行手数料などの初期費用に加え、初月の月額基本料金、選択した有料オプション料金、その他の利用料金が含まれます。口座振替をお選びの場合、初期費用はPayPayまたはコンビニ払いでお支払いいただきます。</p></div></section>
    <section id="price-fees" class="plans-section plans-fees"><div class="container"><div class="plans-section-heading"><span class="plans-eyebrow">SERVICE FEES</span><h2>変更・再発行・その他の手数料</h2><p>各種お手続きの前に、手数料と適用条件をご確認ください。</p></div><h3 class="plans-subheading">SIM・eSIM再発行</h3>${table(["手続き","税込金額","条件"],[["SIMカード再発行（音声SIM）","¥3,300","再発行時"],["SIMカード再発行（データSIM）","¥2,200","再発行時"],["eSIM再発行","¥0","年間3回まで"],["eSIM再発行","¥1,100","年間4回目以降"]])}<h3 class="plans-subheading">契約・プラン変更</h3>${table(["手続き","税込金額","発生条件"],[["プラン変更手数料","¥220","変更1回ごと"],["MNP転出手数料","¥3,300","OPEN SIMから転出する場合"],["SIM種別変更手数料","¥3,300","DOCOMO ⇔ AUの変更"]])}<details class="price-rules"><summary>手続きに関する注意事項</summary><div class="price-rules-content"><p>プラン変更は毎月1日～19日にお申し込みいただくと、次月1日から適用されます。変更のお申し込みは月1回までです。</p></div></details></div><i class="plans-geometry plans-geometry-fees" aria-hidden="true"></i></section>
    <section id="price-payment" class="plans-section plans-payment"><div class="container"><div class="plans-section-heading"><span class="plans-eyebrow">PAYMENT &amp; CONDITIONS</span><h2>お支払い</h2><p>利用できる支払い方法や、料金が発生するタイミングをご確認ください。</p><p>月額料金は、クレジットカード以外のお支払い方法もご利用いただけます。</p></div><div class="payment-method-grid"><a class="payment-method-card" data-route href="${routeHref("/plans/payment/")}#payment-credit"><span class="payment-method-number">01</span><span class="payment-method-icon payment-icon-card" aria-hidden="true">▰</span><strong>クレジットカード</strong></a><a class="payment-method-card" data-route href="${routeHref("/plans/payment/")}#payment-bank"><span class="payment-method-number">02</span><span class="payment-method-icon payment-icon-bank" aria-hidden="true">▥</span><strong>口座振替</strong></a><a class="payment-method-card" data-route href="${routeHref("/plans/payment/")}#payment-store"><span class="payment-method-number">03</span><span class="payment-method-icon payment-icon-store" aria-hidden="true">▦</span><strong>コンビニ払い</strong></a><a class="payment-method-card" data-route href="${routeHref("/plans/payment/")}#payment-paypay"><span class="payment-method-number">04</span><span class="payment-method-icon payment-icon-pay" aria-hidden="true">P</span><strong>PayPay</strong></a></div><p class="plans-footnote">お支払い方法ごとに、初期費用・月額料金・追加費用への適用範囲が異なる場合があります。各方法の条件をご確認のうえ、お申し込みください。</p><h3 class="plans-subheading">料金・お支払いに関するルール</h3>${table(["確認項目","料金ルール"],[["月額料金の課金開始","SIMカード：開通完了日 ／ eSIM：発行完了日"],["初月基本料金","1か月分の料金（日割り計算なし）"],["解約月の基本料金","1か月分の料金"],["通話定額","開始月は1か月分の料金"],["留守番電話","開始月は1か月分の料金"],["割り込み電話着信","開始月は日割り計算"]])}<a class="price-payment-more" data-route href="${routeHref("/plans/payment/")}">お支払い方法を詳しく見る <span aria-hidden="true">→</span></a></div></section>
    <section class="plans-section plans-faq"><div class="container plans-faq-inner"><div class="plans-section-heading"><span class="plans-eyebrow">HELP &amp; FAQ</span><h2>料金についてのよくあるご質問</h2></div><div class="price-faq-list">${faqs}</div></div></section>
    <section class="plans-cta"><div class="container"><span class="plans-eyebrow">START WITH OPEN SIM</span><h2>あなたに合ったプランを選びましょう。</h2><p>料金やお申し込みについてご不明な点がございましたら、お気軽にお問い合わせください。</p><div><a class="button button-primary" data-route href="${routeHref("/application/flow/")}">お申し込みはこちら <span aria-hidden="true">→</span></a><a class="button button-secondary" data-route href="${routeHref("/support/contact/")}">お問い合わせ <span aria-hidden="true">→</span></a></div></div></section>
  </article>`;
}

function esimPage() {
  const devices = [
    ["Apple iPhone", "iPhone 11以降・SE 第2世代 / 第3世代", "主な対応機種の参考情報です。端末の型番や販売地域によって利用できる機能が異なります。"],
    ["Google Pixel", "Google Pixel 4以降の対応モデル", "シリーズや型番により対応状況が異なります。"],
    ["Samsung Galaxy", "S / A / Z シリーズの一部モデル", "シリーズ内でも、販売地域や型番によってeSIM対応状況が異なります。"],
    ["Sony Xperia", "Xperia 1 / 5 / 10 / Ace シリーズの一部", "端末ごとのeSIM対応状況をご確認ください。"],
    ["SHARP AQUOS", "AQUOS R / sense / BASIO active の一部", "端末の型番や販売元によって対応状況が異なります。"],
    ["OPPO", "Reno / A シリーズの一部", "シリーズ内のすべての端末が対応しているわけではありません。"],
    ["Xiaomi", "対応モデルの一例", "ご利用予定の端末がeSIMに対応しているか、メーカーの案内をご確認ください。"],
    ["Apple iPad", "Wi-Fi + Cellular モデル", "eSIM機能を搭載したモデルが対象です。OPEN SIMでの利用可否は事前にご確認ください。"]
  ].map(([name, model, note], i) => `<details class="esim-device"><summary><span class="esim-device-index">${String(i+1).padStart(2,"0")}</span><span><strong>${name}</strong><small>${model}</small></span><b aria-hidden="true">＋</b></summary><div><p>${model}</p><p>${note}</p></div></details>`).join("");
  const faqs = [
    ["eSIM専用のスマートフォンでもOPEN SIMを利用できますか？", "eSIMに対応し、OPEN SIMで利用できる端末であればご利用いただけます。端末の型番や販売地域によって対応状況が異なるため、お申し込み前にご確認ください。"],
    ["eSIMを利用するために、新しいスマートフォンを購入する必要はありますか？", "eSIM対応端末をお持ちの場合、新しいスマートフォンを購入せずに利用できる場合があります。OPEN SIMの対応状況もあわせてご確認ください。"],
    ["eSIMはSIMカードより電波が弱くなりますか？", "eSIMとSIMカードの違いは、SIM情報の保存・設定方法です。eSIMという形式そのものが電波を弱くするわけではありません。通信状況は利用場所、時間帯、ネットワークの混雑状況、端末などによって変動します。"],
    ["Androidならどの機種でもeSIMを利用できますか？", "Android端末のすべてがeSIMに対応しているわけではありません。機種や型番、販売地域によって異なるため、EIDの有無やメーカーの案内をご確認ください。"],
    ["iPadでもeSIMを利用できますか？", "eSIMに対応したWi-Fi + Cellularモデルが対象となります。端末の型番とOPEN SIMでの利用可否を事前にご確認ください。"],
    ["eSIMの設定にはインターネット環境が必要ですか？", "eSIMのダウンロードや設定にインターネット接続が必要です。設定する端末をWi-Fiに接続してからお手続きください。"],
    ["SIMカードとeSIMを同時に利用できますか？", "同時に利用できるかどうかは、端末の仕様や設定、契約内容によって異なります。ご利用の端末の対応状況をご確認ください。"]
  ].map(([q,a])=>`<details class="esim-faq"><summary><span>Q</span><strong>${q}</strong><b aria-hidden="true">＋</b></summary><p>${a}</p></details>`).join("");
  const benefits = [
    ["01","スマホを買い替えなくても使える","今あるスマートフォンを、そのまま活用。","eSIMに対応した端末なら、新しいスマートフォンを購入する必要はありません。eSIM専用モデルでも、OPEN SIMの対応機種であればご利用いただけます。","端末の対応状況を確認"],
    ["02","SIMカードの差し替えが不要","カードを受け取る・入れ替える手間を減らせます。","プラスチック製SIMカードの受け取りや、端末への抜き差しは不要。案内に沿ってeSIMを設定するだけで、新しい通信サービスを利用できます。","受け取りや差し替えの手間を軽減"],
    ["03","手頃な料金でも、eSIMを選べる","料金だけでなく、使いやすさにもこだわりたい方へ。","OPEN SIMなら、手頃な料金で、自分のスマートフォンに合ったeSIMという使い方を選べます。","料金プランを見る"],
    ["04","eSIMだから電波が弱くなることはありません","SIMカードと同じように、モバイル通信を利用できます。","eSIMとSIMカードの違いは、SIM情報の保存・設定方法です。eSIMという形式そのものが電波を弱くするわけではありません。","通信品質・対応エリアを見る"]
  ].map(([number,title,subtitle,body,tag])=>`<article class="esim-benefit"><span class="esim-benefit-number">${number}</span><div><p class="esim-benefit-tag">${tag}</p><h3>${title}</h3><h4>${subtitle}</h4><p>${body}</p></div><span class="esim-benefit-mark" aria-hidden="true">${number === "01" ? "↗" : number === "02" ? "−" : number === "03" ? "¥" : "≈"}</span></article>`).join("");
  const useCases = [["eSIM専用のスマートフォンを使っている方","assets/esim-use-dedicated.jpg"],["今のスマホを買い替えずに利用したい方","assets/esim-use-current-phone.jpg"],["SIMカードの受け取りや差し替えを避けたい方","assets/esim-use-no-swap.jpg"],["手頃な料金でeSIMを利用したい方","assets/esim-use-affordable.jpg"],["スマートフォンの使い方に合わせてSIMを選びたい方","assets/esim-use-flexible.jpg"]].map(([text,image])=>`<article class="esim-use-card"><img src="${image}" alt="${text}" loading="lazy"><strong>${text}</strong></article>`).join("");
  return `<article class="esim-page">
    <header class="esim-hero"><div class="container esim-hero-inner"><div class="esim-hero-copy"><span class="esim-eyebrow">OPEN SIM / eSIM GUIDE</span><h1>eSIMという、<br>もうひとつの選択肢。</h1><h2>手軽に、スマートに。あなたのスマホに合った通信スタイルを。</h2><p>OPEN SIMなら、手頃な料金でもeSIMを選べます。対応端末なら、今お使いのスマートフォンで利用できます。</p></div><div class="esim-hero-art" aria-hidden="true"><div class="esim-art-orbit"></div><div class="esim-art-phone"><span></span><i>eSIM</i><b>OPEN<br>SIM</b><small>つながる、あなたの毎日。</small></div><div class="esim-art-chip">e</div><div class="esim-art-dot esim-art-dot-a"></div><div class="esim-art-dot esim-art-dot-b"></div></div></div><span class="esim-hero-geometry esim-hero-geometry-a" aria-hidden="true"></span><span class="esim-hero-geometry esim-hero-geometry-b" aria-hidden="true"></span></header>
    <nav class="esim-index" aria-label="ページ内メニュー"><div class="container"><a data-section-link href="#esim-about">eSIMとは？</a><a data-section-link href="#esim-benefits">eSIMの特徴</a><a data-section-link href="#esim-devices">対応端末</a><a data-section-link href="#esim-check">利用前の確認</a><a data-section-link href="#esim-faq">よくある質問</a><a data-section-link href="#esim-apply">申込・設定方法</a></div></nav>
    <section id="esim-about" class="esim-section esim-about"><div class="container"><div class="esim-section-heading"><span class="esim-section-pill">01　eSIMについて</span><h2>そもそも、eSIMとは？</h2></div><div class="esim-compare"><article class="esim-compare-card"><img class="esim-compare-photo" src="assets/sim-card-physical.webp" alt="SIMカードを取り付けるスマートフォン" loading="lazy"><h3>SIMカード</h3><p>物理的なカードを使用</p><p>端末に挿入して利用</p></article><span class="esim-compare-vs" aria-hidden="true">→</span><article class="esim-compare-card esim-compare-digital"><img class="esim-compare-photo" src="assets/esim-card-visual.png" alt="SIMカードを抜き差しせずに利用するeSIMのイメージ" loading="lazy"><h3>eSIM</h3><p>カードの抜き差しが不要</p><p>対応端末に通信情報を設定することで利用できます</p></article></div></div><i class="esim-geometry esim-geometry-about" aria-hidden="true"></i></section>
    <section id="esim-benefits" class="esim-section esim-benefits-section"><div class="container"><div class="esim-section-heading"><span class="esim-section-pill">02　eSIMの特徴</span><h2>eSIMを選ぶ、4つのメリット。</h2></div><div class="esim-benefit-grid">${benefits}</div><p class="esim-small-note">※ 通信エリアや速度は、ネットワーク、端末、ご利用の場所や時間帯などによって異なります。</p></div></section>
    <section class="esim-section esim-use"><div class="container"><div class="esim-section-heading"><span class="esim-section-pill">03　おすすめの方</span><h2>こんな方にeSIMがおすすめ！</h2></div><div class="esim-use-grid">${useCases}</div></div><i class="esim-geometry esim-geometry-use" aria-hidden="true"></i></section>
    <section id="esim-devices" class="esim-section esim-devices-section"><div class="container esim-narrow"><div class="esim-section-heading"><span class="esim-section-pill">04　対応端末</span><h2>自分のスマートフォンで、eSIMをはじめよう。</h2><p>以下は、eSIMに対応している主な端末の参考一覧です。</p></div><div class="esim-device-list">${devices}</div><p class="esim-notice">※ eSIM機能を搭載した機種の参考一覧です。端末の販売地域、型番、通信事業者によって利用できる機能が異なります。OPEN SIMでの利用可否は事前にご確認ください。</p><a class="esim-inline-link" data-route href="${routeHref("/features/coverage/")}">OPEN SIMの対応端末・通信エリアを確認する <span aria-hidden="true">→</span></a></div></section>
    <section id="esim-check" class="esim-section esim-check-section"><div class="container"><div class="esim-section-heading"><span class="esim-section-pill">05　端末の確認方法</span><h2>eSIMが利用できるか確認する方法</h2></div><div class="esim-check-grid"><article class="esim-check-card"><span class="esim-platform">iPhone / iPad</span><ol class="esim-eid-steps"><li>「設定」アプリを起動。</li><li>「一般」を選択。</li><li>「情報」を選択。</li><li>「EID」欄に32桁の数字が記載されています。</li></ol><div class="esim-eid-photos"><img src="assets/eid-iphone-01.png" alt="iPhoneの設定画面で一般を選ぶ" loading="lazy"><img src="assets/eid-iphone-02.png" alt="iPhoneの一般画面で情報を選ぶ" loading="lazy"><img src="assets/eid-iphone-03.png" alt="iPhoneの情報画面でEIDを確認する" loading="lazy"></div></article><article class="esim-check-card"><span class="esim-platform">Androidスマートフォン／タブレット</span><ol class="esim-eid-steps"><li>「設定」アプリを起動。</li><li>「デバイス情報」を選択。</li><li>「EID」を選択。</li><li>32桁の数字が記載されています。</li></ol><div class="esim-eid-photos"><img src="assets/eid-android-01.png" alt="Androidの設定画面で端末情報を選ぶ" loading="lazy"><img src="assets/eid-android-02.png" alt="Androidの端末情報画面でステータス情報を選ぶ" loading="lazy"><img src="assets/eid-android-03.png" alt="Androidのステータス情報画面でeSIM IDを確認する" loading="lazy"></div></article></div><div class="esim-eid-note"><span>EIDとは？</span><h3>eSIMに関する識別番号です。</h3><p>EIDが表示されない場合、eSIMに対応していない可能性があります。</p></div></div></section>
    <section class="esim-section esim-points"><div class="container esim-narrow"><div class="esim-section-heading"><span class="esim-section-pill">06　ご利用前の確認</span><h2>eSIMを利用する前に確認したい3つのポイント</h2></div><div class="esim-point-list"><article><span>01</span><div><h3>EID・端末の対応状況</h3><p>eSIMに対応していることに加え、OPEN SIMの通信サービスで利用できる端末である必要があります。EIDや端末の型番などを<a class="esim-text-link" data-section-link href="#esim-devices">ご確認ください</a>。</p></div></article><article><span>02</span><div><h3>SIMロックが解除されていること</h3><p>他社で購入した端末を利用する場合は、SIMロックの有無をご確認ください。</p><div class="esim-lock-box"><strong>iPhoneの場合</strong><p>設定 → 一般 → 情報 → SIMロック</p><p>「SIMロックなし」と表示されていれば解除済みです。</p><strong>Androidの場合</strong><p>端末によって確認方法が異なります。設定画面や販売元にご確認ください。</p></div></div></article><article><span>03</span><div><h3>VoLTEに対応していること</h3><p>音声通話をご利用いただく場合は、端末がVoLTE（4G回線を利用した音声通話）に対応している必要があります。</p></div></article></div></div><i class="esim-geometry esim-geometry-points" aria-hidden="true"></i></section>
    <section id="esim-faq" class="esim-section esim-faq-section"><div class="container esim-narrow"><div class="esim-section-heading"><span class="esim-section-pill">07　よくある質問</span><h2>eSIMに関するよくあるご質問</h2></div><div class="esim-faq-list">${faqs}</div></div></section>
    <section id="esim-apply" class="esim-section esim-apply-section"><div class="container"><div class="esim-section-heading"><span class="esim-section-pill">08　お申し込み</span><h2>eSIMのお申し込みに必要なもの</h2><p>お申し込み前に、以下をご用意ください。</p></div><div class="esim-prepare-grid"><article><span>01</span><div><h3>OPEN SIM サイトのアカウント</h3><p>初めてご利用になる方は、新規登録が必要です。</p></div></article><article><span>02</span><div><h3>マイナンバーカードと暗証番号</h3><p>ご本人確認のお手続きに使用します。</p></div></article><article><span>03</span><div><h3>ご本人名義のクレジットカード</h3><p>お申し込み時に必要です。</p></div></article><article><span>04</span><div><h3>インターネット環境（Wi-Fi）・メールアドレス</h3><p>eSIMの設定やご案内の受信に必要です。</p></div></article></div><div class="esim-extra-plan"><strong>プランを追加で申し込む場合</strong><p>プランを追加で申し込む際は、マイナンバーカードの登録は不要です。</p></div><aside class="esim-mnp-alert"><span class="esim-section-pill">他社からお乗り換えのお客様へ</span><ul><li>お乗り換えする電話番号の契約者名義と、マイナンバーカードに記載された名義は同一である必要があります。</li><li>MNP予約番号を事前に取得する必要があります。</li><li>MNP予約番号の有効期間が7日間以上残っている必要があります。</li></ul><p>取得後はお早めにお申し込みください。</p></aside></div></section>
    <section class="esim-section esim-setup-section"><div class="container esim-narrow"><div class="esim-section-heading"><span class="esim-section-pill">09　設定方法</span><h2>お申し込み後のスマホの設定方法</h2><p>ご利用のスマートフォンに合わせて設定方法をご確認ください。</p></div><details class="esim-setup-accordion"><summary><span>iPhone</span><b aria-hidden="true">＋</b></summary><div class="esim-setup-content"><details open><summary>STEP 1｜eSIMをダウンロード</summary><div><p>eSIMを利用する端末をWi-Fiに接続してください。</p><ol><li>eSIMがインストール可能になると、プッシュ通知が届きます。</li><li>通知をタップし、「モバイル通信を設定」を選択します。</li><li>「モバイル通信を設定」画面で「続ける」をタップします。</li><li>「モバイル通信設定完了」の画面が表示されるまで待ちます。</li></ol><h4>プッシュ通知が届かない場合</h4><p>次のいずれかの方法で設定してください。</p><ul><li>アクティベーション用QRコードを読み取る</li><li>アクティベーションコードをコピーして入力する</li></ul></div></details><details><summary>STEP 2｜利用方法を選択</summary><div><p>「シングルSIM」または「デュアルSIM」から、利用用途に合った方法を選択してください。</p></div></details><div class="esim-delete-warning"><strong>重要な注意事項</strong><p>ご契約中は誤って「eSIMを削除（モバイル通信プランの削除）」しないようご注意ください。削除するとSIMが消えてインターネットにつながらなくなります。</p></div></div></details><details class="esim-setup-accordion"><summary><span>Android</span><b aria-hidden="true">＋</b></summary><div class="esim-setup-content"><p>Android端末はメーカーや機種によって設定画面や手順が異なります。端末に表示される案内に沿って設定してください。EIDやeSIMへの対応状況は、端末のメーカーまたは販売元にご確認ください。</p></div></details><div class="esim-network-link"><div><span class="esim-eyebrow">NETWORK SETTINGS</span><h3>ネットワークの設定</h3><p>eSIMのダウンロード完了後、端末のネットワーク設定（インターネット接続設定）を行います。</p></div><a data-route href="${routeHref("/support/apn/")}">ネットワーク設定方法を見る <span aria-hidden="true">→</span></a></div></div></section>
    <section class="esim-section esim-reissue"><div class="container esim-narrow"><div class="esim-reissue-card"><span class="esim-section-pill">10　変更・再発行</span><h2>eSIMに変更・再発行する場合</h2><p>以下のような場合は、マイページの「eSIMに変更/再発行」からお手続きください。</p><ul><li>機種変更後、新しい端末でeSIMを使いたい</li><li>SIMカードからeSIMへ変更したい</li><li>誤って「モバイル通信プラン」を削除してしまった</li><li>PINロック解除コードの入力を10回連続して間違え、完全にロックされた</li></ul><div class="esim-reissue-fee"><div><span>手数料について</span><strong>eSIMの発行手数料（税込）</strong></div><b>¥3,300</b></div><p class="esim-small-note">※ お手続きの種類や再発行回数によって料金が異なる場合があります。最新のeSIM再発行条件・手数料は料金プラン詳細をご確認ください。</p><a class="esim-secondary-link" data-route href="${routeHref("/mypage/")}">マイページへ <span aria-hidden="true">→</span></a></div></div></section>
    <section class="esim-ending"><div class="container"><span class="esim-eyebrow">OPEN SIM / eSIM</span><h2>自分のスマートフォンで、<br>eSIMをはじめよう。</h2><p>手頃な料金で、自分の端末に合った通信スタイルを選んでみませんか？</p><a class="esim-ending-button" data-route href="${routeHref("/application/web/")}">eSIMを申し込む <span aria-hidden="true">→</span></a><p class="esim-ending-note">対応端末を確認してからお申し込みください。</p></div><i class="esim-geometry esim-ending-geometry" aria-hidden="true"></i></section>
  </article>`;
}

function simCardPage() {
  const precautions = [
    ["ICチップを傷つけない", "ICチップの汚れや傷に注意してください。", "ICチップ部分にはできるだけ触れず、カードの側面を持ってお取り扱いください。"],
    ["強い衝撃や無理な力を加えない", "曲げたり、落としたり、無理に挿入しないでください。", "SIMカードやSIMトレイが破損するおそれがあります。向きや形状を確認してから、ゆっくり取り付けてください。"],
    ["水や高温を避ける", "液体や高温になる場所に置かないでください。", "水濡れや高温は、SIMカードやICチップの故障につながる場合があります。"],
    ["保管方法について", "湿気やほこりを避け、安全な場所に保管してください。", "取り外したSIMカードは、紛失や破損を防げる場所に保管してください。"]
  ].map(([title,summary,body],i)=>`<details class="physical-care"><summary><span>${String(i+1).padStart(2,"0")}</span><span><strong>${title}</strong><small>${summary}</small></span><b aria-hidden="true">＋</b></summary><p>${body}</p></details>`).join("");
  const faqs = [
    ["SIMカードを取り付けても通信できない場合はどうすればよいですか？", "まず端末の取扱説明書を確認し、SIMカードの向きやトレイへのセット状態をご確認ください。必要に応じて端末のネットワーク設定・APN設定もご確認ください。解決しない場合はOPEN SIMサポートへお問い合わせください。"],
    ["SIMカードのICチップに触れても大丈夫ですか？", "汚れや傷を防ぐため、ICチップ部分にはできるだけ触れないようにしてください。取り扱う際はカードの側面を持ってください。"],
    ["PINコードを忘れた場合はどうすればよいですか？", "自己判断で入力を繰り返さず、PUKコードがわからない場合はOPEN SIMサポートへお問い合わせください。PUKコードも一定回数間違えると、SIMカードが完全にロックされる場合があります。"],
    ["SIMカードを紛失した場合はどうすればよいですか？", "SIMカードの再発行が必要になることがあります。手続き方法や発行手数料について、OPEN SIMサポートへお問い合わせください。"],
    ["SIMカードとeSIMを同時に利用できますか？", "端末がデュアルSIMに対応している場合、組み合わせて利用できることがあります。対応状況や利用できる機能は機種・OS・回線の組み合わせによって異なります。"]
  ].map(([q,a])=>`<details class="physical-faq"><summary><span>Q</span><strong>${q}</strong><b aria-hidden="true">＋</b></summary><p>${a}</p></details>`).join("");
  const installSteps = [
    ["SIMトレイの位置を確認", "スマートフォンのSIMトレイの位置を確認します。"],
    ["SIMトレイを取り出す", "端末に付属しているSIMピンなどを使用して、SIMトレイを取り出します。"],
    ["切り欠きの形を合わせる", "SIMカードの切り欠き部分とトレイの形状を合わせます。"],
    ["SIMカードをセットする", "SIMカードを正しい向きでトレイにセットします。"],
    ["SIMトレイを戻す", "SIMトレイを端末に戻します。"]
  ].map(([title,text],i)=>`<article class="physical-step"><span class="physical-step-number" aria-hidden="true">${String(i+1).padStart(2,"0")}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join("");
  const removeSteps = [
    ["端末の取扱説明書を確認", "SIMトレイの位置や取り出し方を、お使いの端末の取扱説明書で確認します。"],
    ["SIMトレイを取り出す", "端末に付属しているSIMピンなどを使用して、SIMトレイを取り出します。"],
    ["SIMカードを取り外す", "SIMカードを無理に曲げたり、ICチップ部分を傷つけたりしないように取り外します。"],
    ["SIMカードを安全に保管する", "湿気やほこりを避け、安全な場所に保管してください。"]
  ].map(([title,text],i)=>`<article class="physical-step"><span class="physical-step-number" aria-hidden="true">${String(i+1).padStart(2,"0")}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join("");
  return `<article class="physical-page">
    <header class="physical-hero"><div class="container physical-hero-inner"><div class="physical-hero-copy"><span class="physical-eyebrow">OPEN SIM / SUPPORT GUIDE</span><h1>物理SIMについて</h1><h2>SIMカードの基本から、取り付け方法・安全な使い方まで。</h2><p>SIMカードの仕組みや取り扱い方法、困ったときの対処方法をご案内します。</p><a class="physical-primary" data-section-link href="#physical-install">SIMカードの取り付け方法を見る <span aria-hidden="true">↓</span></a></div><div class="physical-hero-visual" aria-hidden="true"><svg viewBox="0 0 360 280"><path class="physical-hero-shadow" d="M93 28h174l42 42v151a24 24 0 0 1-24 24H93a24 24 0 0 1-24-24V52a24 24 0 0 1 24-24z"/><path class="physical-card-shape" d="M98 39h145l38 38v140a17 17 0 0 1-17 17H98a17 17 0 0 1-17-17V56a17 17 0 0 1 17-17z"/><path class="physical-chip" d="M133 96h91v67h-91z"/><path class="physical-chip-line" d="M163 96v67m30-67v67m-60-34h91m-62-33v17h31V96m-31 67v-17h31v17"/><path class="physical-notch" d="M243 39v38h38"/><circle class="physical-orb" cx="283" cy="204" r="38"/><path class="physical-orb-line" d="m267 204 11 11 22-24"/><path class="physical-dash" d="M39 85h27m-14-14v28m263-90v26m-13-13h26M42 215h22"/></svg></div></div><i class="physical-hero-geometry" aria-hidden="true"></i></header>
    <nav class="physical-index" aria-label="ページ内メニュー"><div class="container"><a data-section-link href="#physical-about">SIMカードとは？</a><a data-section-link href="#physical-parts">各部名称</a><a data-section-link href="#physical-install">取り付け・取り外し</a><a data-section-link href="#physical-pin">PIN・PUK</a><a data-section-link href="#physical-care">取り扱いの注意</a><a data-section-link href="#physical-dual">デュアルSIM</a><a data-section-link href="#physical-reissue">再発行</a><a data-section-link href="#physical-faq">よくある質問</a></div></nav>
    <section id="physical-about" class="physical-section physical-about"><div class="container physical-about-inner"><div class="physical-section-heading"><span class="physical-pill">01　基本を知る</span><h2>SIMカードとは？</h2><h3>通信サービスを利用するために必要なICカードです。</h3><p>SIMカードには、電話番号や契約者情報など、通信サービスの利用に必要な情報が記録されています。</p><p>スマートフォンにSIMカードを挿入することで、音声通話やSMS、モバイルデータ通信などをご利用いただけます。</p><p class="physical-emphasis">OPEN SIMでは、対応するスマートフォンにSIMカードを挿入してご利用いただけます。</p></div><figure class="physical-sim-figure physical-sim-photo"><img src="assets/sim-card-about.webp" alt="スマートフォンとSIMカード" loading="lazy"></figure></div></section>
    <section id="physical-parts" class="physical-section physical-parts"><div class="container"><div class="physical-section-heading"><span class="physical-pill">02　カードの構造</span><h2>SIMカードの各部名称</h2></div><div class="physical-parts-layout"><div class="physical-parts-diagram"><img src="assets/sim-card-parts.png" alt="スマートフォンとSIMカードの各部を示した図"></div><div class="physical-parts-list"><article><span>01</span><div><h3>ICチップ</h3><p>通信サービスの利用に必要な情報を読み取る部分です。</p></div></article><article><span>02</span><div><h3>カード部分</h3><p>スマートフォンに挿入するためのプラスチック部分です。</p></div></article><article><span>03</span><div><h3>切り欠き</h3><p>SIMカードを正しい向きで挿入するための目印です。</p></div></article></div></div><p class="physical-inline-warning"><strong>取り扱い時の注意</strong> ICチップ部分を傷つけたり、汚したりしないようご注意ください。</p></div><i class="physical-geometry physical-parts-geometry" aria-hidden="true"></i></section>
    <section id="physical-install" class="physical-section physical-install"><div class="container"><div class="physical-section-heading"><span class="physical-pill">03　操作方法</span><h2>SIMカードの取り付け・取り外し方法</h2><p>作業を行う際は、お使いの端末の取扱説明書をご確認ください。</p></div><div class="physical-tabs" role="tablist" aria-label="SIMカードの操作方法"><button class="is-active" type="button" role="tab" aria-selected="true" data-sim-tab="install">取り付け</button><button type="button" role="tab" aria-selected="false" data-sim-tab="remove">取り外し</button></div><div class="physical-tab-panel" role="tabpanel" data-sim-panel="install"><div class="physical-step-list">${installSteps}</div></div><div class="physical-tab-panel" role="tabpanel" data-sim-panel="remove" hidden><div class="physical-step-list physical-step-list-remove">${removeSteps}</div></div><div class="physical-install-notes"><strong>作業時の注意事項</strong><ul><li>SIMカードの向きを確認してから取り付けてください。</li><li>無理な力を加えて挿入・取り外しをしないでください。</li><li>端末に合ったSIMサイズをご使用ください。</li></ul></div></div></section>
    <section id="physical-pin" class="physical-section physical-pin"><div class="container physical-narrow"><div class="physical-section-heading"><span class="physical-pill">04　安全に使う</span><h2>PINコード・PUKコードについて</h2></div><div class="physical-pin-layout"><div class="physical-pin-flow"><article><span>01</span><div><h3>PINコードとは？</h3><p>SIMカードを保護するための暗証番号です。端末の設定によっては、電源を入れたときやSIMカードを利用するときに入力が必要になります。</p></div></article><article class="physical-pin-warn"><span>02</span><div><h3>PINコードを一定回数間違えるとSIMカードがロックされます</h3><p>ロックを解除するには、PUKコード（PINロック解除コード）の入力が必要です。</p></div></article><article class="physical-pin-danger"><span>03</span><div><h3>PUKコードも一定回数間違えるとSIMカードが完全にロックされる場合があります</h3><p>完全にロックされた場合は、利用できなくなることがあります。</p></div></article></div><figure class="physical-pin-photo"><img src="assets/pin-code.jpg" alt="SIMカードのPINコード入力画面" loading="lazy"></figure></div></div><i class="physical-geometry physical-pin-geometry" aria-hidden="true"></i></section>
    <section id="physical-care" class="physical-section physical-care-section"><div class="container physical-narrow"><div class="physical-section-heading"><span class="physical-pill">05　安全に使う</span><h2>SIMカードを安全にご利用いただくために</h2></div><div class="physical-care-list">${precautions}</div></div></section>
    <section id="physical-dual" class="physical-section physical-dual"><div class="container physical-dual-inner"><div class="physical-dual-copy"><span class="physical-pill">06　便利な使い方</span><h2>デュアルSIM機能について</h2><h3>1台のスマートフォンで、複数のSIMを利用できる機能です。</h3><p>端末がデュアルSIMに対応している場合、SIMカードとeSIM、または複数のSIMを組み合わせて利用できることがあります。</p><p class="physical-dual-note">※ デュアルSIMの対応状況や利用できる機能は、スマートフォンの機種やOSによって異なります。OPEN SIMの回線との組み合わせについては、対応状況をご確認ください。</p></div><div class="physical-dual-visual" aria-hidden="true"><div class="physical-dual-phone"><span>SIM 1</span><span>SIM 2</span></div><div class="physical-dual-orbit"></div></div><div class="physical-dual-use"><article><span>01</span><strong>仕事用とプライベート用</strong><p>用途に応じて回線を使い分ける。</p></article><article><span>02</span><strong>電話番号を使い分ける</strong><p>複数の電話番号を1台で管理する。</p></article><article><span>03</span><strong>通信環境に合わせて利用</strong><p>利用するSIMを切り替えて使用する。</p></article></div></div></section>
    <section id="physical-reissue" class="physical-section physical-reissue"><div class="container physical-narrow"><div class="physical-reissue-card"><span class="physical-pill">07　再発行</span><h2>SIMカードの再発行について</h2><p>SIMカードを紛失・破損した場合や、正常に利用できなくなった場合は、再発行のお手続きが必要になることがあります。</p><div class="physical-reissue-contact"><div><strong>再発行をご希望の場合</strong><p>OPEN SIMサポートへお問い合わせください。</p><small>手続き方法、発行手数料、再発行にかかる期間などについてご案内します。</small></div><a data-route href="${routeHref("/support/contact/")}">サポート・お問い合わせ <span aria-hidden="true">→</span></a></div></div></div></section>
    <section id="physical-faq" class="physical-section physical-faq-section"><div class="container physical-narrow"><div class="physical-section-heading"><span class="physical-pill">08　よくある質問</span><h2>困ったときは、こちらをご確認ください。</h2><p>よくあるご質問から、解決方法をご確認いただけます。</p></div><div class="physical-faq-list">${faqs}</div></div></section>
    <section class="physical-ending"><div class="container"><h2>SIMカードのご利用でお困りですか？</h2><p>お困りの内容に合わせて、サポート情報をご確認いただけます。</p><div><a class="physical-ending-primary" data-route href="${routeHref("/support/contact/")}">お問い合わせはこちら <span aria-hidden="true">→</span></a><a class="physical-ending-secondary" data-route href="${routeHref("/support/apn/")}">ネットワーク設定・APN設定を見る <span aria-hidden="true">→</span></a></div></div><i class="physical-geometry physical-ending-geometry" aria-hidden="true"></i></section>
  </article>`;
}

function initSimCardTabs() {
  const root = document.querySelector(".physical-page");
  if (!root) return;
  const tabs = [...root.querySelectorAll("[data-sim-tab]")];
  const panels = [...root.querySelectorAll("[data-sim-panel]")];
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const selected = tab.dataset.simTab;
    tabs.forEach(item => {
      const active = item.dataset.simTab === selected;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.simPanel !== selected; });
  }));
}

function paymentPage() {
  const paymentMethods = [
    ["01","クレジットカード","payment-credit-card.png","payment-credit"],
    ["02","口座振替","payment-bank.jpg","payment-bank"],
    ["03","コンビニ払い","payment-convenience.png","payment-store"],
    ["04","PayPay","payment-paypay.webp","payment-paypay"]
  ];
  const cards = paymentMethods.map(([n,name,image,id])=>`<a class="payment-method-card" data-section-link href="#${id}"><span class="payment-method-number">${n}</span><img class="payment-method-icon payment-method-photo" src="assets/${image}" alt="${name}" loading="lazy"><strong>${name}</strong></a>`).join("");
  const stores = ["セブン-イレブン","ファミリーマート","ローソン","ミニストップ"].map((name,i)=>`<button type="button" class="payment-store-tab${i===0?" is-active":""}" role="tab" aria-selected="${i===0}" data-store-tab="${i}">${name}</button>`).join("");
  const storePanels = ["セブン-イレブン","ファミリーマート","ローソン","ミニストップ"].map((name,i)=>`<div class="payment-store-panel" role="tabpanel" data-store-panel="${i}"${i===0?"":" hidden"}><strong>${name}</strong><p>各店舗の具体的な操作方法は、決済方式の確認後にご案内します。</p></div>`).join("");
  return `<article class="payment-page">
    <header class="payment-hero"><div class="container payment-hero-inner"><span class="payment-eyebrow">OPEN SIM / PAYMENT GUIDE</span><h1>お支払い方法</h1><h2>あなたに合ったお支払い方法をお選びいただけます。</h2></div><i class="payment-hero-geometry" aria-hidden="true"></i></header>
    <section id="payment-methods" class="payment-section payment-methods"><div class="container"><div class="payment-section-heading"><span class="payment-pill">PAYMENT OPTIONS</span><h2>ご利用可能なお支払い方法</h2></div><div class="payment-method-grid">${cards}</div></div></section>
    <section id="payment-credit" class="payment-section payment-detail payment-credit"><div class="container payment-detail-inner"><div class="payment-detail-copy"><span class="payment-detail-number">01</span><span class="payment-pill">CREDIT CARD</span><h2>クレジットカード</h2><p>ご利用可能なクレジットカードを登録して、お支払いいただけます。</p><h3>ご利用可能なカードブランド</h3><div class="payment-brand-list" aria-label="カードブランドの例"><span>VISA</span><span>Mastercard</span><span>JCB</span><span>American Express</span><span>Diners Club</span></div></div><div class="payment-step-card"><h3>カード情報の登録</h3><ol><li>お支払い方法の選択画面で「クレジットカード」を選択します。</li><li>カード番号・有効期限など、画面に表示される必要情報を入力します。</li><li>必要に応じて本人認証を行い、登録を完了します。</li></ol><p class="payment-note">※ 登録画面や本人認証の手順は、実際の決済システムに合わせてご案内します。</p></div></div></section>
    <section id="payment-bank" class="payment-section payment-detail payment-bank"><div class="container payment-detail-inner"><div class="payment-detail-copy"><span class="payment-detail-number">02</span><span class="payment-pill">BANK TRANSFER</span><h2>口座振替</h2><p>金融機関の口座を登録することで、登録した口座から利用料金をお支払いいただけます。</p><h3>対応金融機関</h3><p>対応金融機関の一覧はこちらからご確認いただけます。</p><a class="payment-list-link" data-route href="${routeHref("/support/contact/")}">対応金融機関一覧について確認する <span aria-hidden="true">→</span></a><p class="payment-note">※ 金融機関一覧およびリンク先は、OPEN SIMの対応状況確定後に設定します。</p></div><div class="payment-step-card"><h3>口座の登録方法</h3><ol><li>お支払い方法の選択画面で「口座振替」を選択します。</li><li>画面の案内に沿って金融機関を選択します。</li><li>必要な口座情報を入力し、登録手続きを行います。</li><li>口座登録の完了を確認します。</li></ol><p class="payment-initial-fee-note">口座振替をお選びの場合、初期費用はPayPayまたはコンビニ払いでお支払いいただきます。</p><div class="payment-pending"><strong>口座登録完了までのご案内</strong><p>口座登録が完了するまでの目安や、その間のお支払い方法については、別途ご案内します。</p></div></div></div></section>
    <section id="payment-store" class="payment-section payment-detail payment-store"><div class="container payment-detail-inner"><div class="payment-detail-copy"><span class="payment-detail-number">03</span><span class="payment-pill">CONVENIENCE STORE</span><h2>コンビニ払い</h2><p>お支払いに必要な決済番号などを使用して、対応するコンビニエンスストアでお支払いいただけます。</p><h3>対応コンビニエンスストア</h3><div class="payment-store-tabs" role="tablist" aria-label="コンビニエンスストア">${stores}</div><div class="payment-store-panels">${storePanels}</div><p class="payment-note">※ 対応店舗は決済会社の仕様確認後に確定します。</p><div class="payment-step-card payment-store-steps"><h3>お支払いの流れ</h3><ol><li>マイページなどで、お支払いに必要な決済番号を確認します。</li><li>対応するコンビニエンスストアで、画面の案内に従って手続きを行います。</li><li>店頭でお支払いを完了します。</li><li>必要に応じて、レシート等を保管してください。</li></ol><div class="payment-pending"><strong>店舗ごとのお支払い方法</strong><p>各店舗の具体的な操作方法は、決済方式の確認後にご案内します。</p></div></div></div></div></section>
    <section id="payment-paypay" class="payment-section payment-detail payment-paypay"><div class="container payment-detail-inner"><div class="payment-detail-copy"><span class="payment-detail-number">04</span><span class="payment-pill">PAYPAY</span><h2>PayPay</h2><p>PayPayを利用してお支払いいただけます。</p><h3>PayPayでのお支払い</h3><p>お支払いの際は、画面に表示される案内に従って決済手続きを行ってください。</p><div class="payment-paypay-mark" aria-label="PayPay">PayPay</div></div><div class="payment-step-card"><h3>お支払いの流れ</h3><ol><li>お支払い方法の選択画面で「PayPay」を選択します。</li><li>画面に表示される案内に従って決済手続きを行います。</li><li>決済完了後、お支払い状況をご確認ください。</li></ol><p class="payment-note">※ 実際の決済画面、PayPayアプリへの遷移方法、お支払い履歴の確認場所は、決済方式の確定後にご案内します。</p><img class="payment-paypay-flow-image" src="assets/paypay-payment-flow.png" alt="OPEN SIMの注文手続きからPayPayでのお支払い完了までの流れ" loading="lazy"></div></div></section>
    <section class="payment-ending"><div class="container"><h2>お支払い方法についてご不明な点はありませんか？</h2><p>お困りの際は、OPEN SIMサポートへお問い合わせください。</p><a data-route href="${routeHref("/support/contact/")}">お問い合わせはこちら <span aria-hidden="true">→</span></a></div><i aria-hidden="true"></i></section>
  </article>`;
}

function initPaymentStoreTabs() {
  const root = document.querySelector(".payment-page");
  if (!root) return;
  const tabs = [...root.querySelectorAll("[data-store-tab]")];
  const panels = [...root.querySelectorAll("[data-store-panel]")];
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const selected = tab.dataset.storeTab;
    tabs.forEach(item => {
      const active = item.dataset.storeTab === selected;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.storePanel !== selected; });
  }));
}

function mnpPage() {
  const makeTable = (headers, rows) => `<div class="mnp-table-wrap"><table><thead><tr>${headers.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const checkItems = [
    "現在の電話番号・契約中の携帯電話会社",
    "契約者の氏名・生年月日・住所",
    "乗り換え元と乗り換え先の契約者名義",
    "MNPワンストップの対応状況",
    "MNP予約番号・有効期限・残り日数",
    "利用端末とSIM・eSIMの対応状況",
    "契約事務手数料・SIM発行費用・月額料金",
    "キャリアメール・ポイント・割引・端末残債"
  ].map((text,i)=>`<label class="mnp-check-item"><input type="checkbox" data-mnp-check><span>${String(i+1).padStart(2,"0")}</span><strong>${text}</strong></label>`).join("");
  const stepsA = ["乗り換え先のWebサイトでMNPを選択","現在の携帯電話会社を選択","転出元サイトで本人認証・確認","乗り換え先に戻り、申込情報を入力","SIMカード受け取り、またはeSIM設定準備","回線切り替え・初期設定"];
  const stepsB = ["現在の携帯電話会社で予約番号を取得","予約番号と有効期限を確認","乗り換え先でMNP申し込み","契約者情報・予約番号などを入力","SIMカード受け取り、またはeSIM設定準備","回線切り替え・初期設定"];
  const flowCards = [["A","ワンストップ方式","予約番号を取得せずに乗り換える",stepsA],["B","予約番号方式","予約番号を取得して乗り換える",stepsB]].map(([key,title,lead,steps])=>`<article class="mnp-flow-card mnp-flow-${key.toLowerCase()}"><div class="mnp-flow-heading"><span>${key}</span><div><h3>${title}</h3><p>${lead}</p></div></div><ol>${steps.map((step,i)=>`<li><span>${String(i+1).padStart(2,"0")}</span>${step}</li>`).join("")}</ol></article>`).join("");
  const benefits = [
    ["電話番号をそのままに","家族や友人、仕事関係の相手に新しい番号を知らせる手間を減らせます。"],
    ["料金プランを見直せる","データ使用量や通話頻度に合ったプランを選び直せます。"],
    ["キャンペーンを利用できる場合も","事業者によってはMNP向けの割引や特典があります。"],
    ["端末をそのまま使える場合も","端末が通信方式・周波数帯・SIMに対応していれば継続利用できる場合があります。"]
  ].map(([title,body],i)=>`<article class="mnp-benefit"><span>${String(i+1).padStart(2,"0")}</span><h3>${title}</h3><p>${body}</p></article>`).join("");
  const cautions = [
    ["MNP予約番号には有効期限がある","通常15日間。乗り換え先が必要とする残り日数も確認しましょう。"],
    ["契約者名義は原則として一致させる","乗り換え元と乗り換え先の契約者名義を確認してください。"],
    ["予約番号を取得しただけでは解約されない","通常は乗り換え先での開通・回線切り替え完了時に契約が終了します。"],
    ["回線切り替え中は一時的に通信できない場合がある","仕事や重要な連絡が少ない時間帯での手続きがおすすめです。"],
    ["スマートフォンの対応状況を確認する","SIMロックだけでなく通信方式・周波数帯なども確認してください。"],
    ["メール・ポイント・割引・決済サービスを確認する","乗り換え後に利用できなくなるサービスがないか事前に確認しましょう。"],
    ["端末代金の残債を確認する","分割払いが残っている場合、乗り換え後も支払いが続くことがあります。"],
    ["未払い料金や契約状況を確認する","未払いがある場合、手続きに影響する可能性があります。"],
    ["データ移行はMNPとは別に行う","写真・連絡先・アプリなどは、必要に応じてバックアップ・移行してください。"]
  ].map(([title,body],i)=>`<article class="mnp-caution"><span>${String(i+1).padStart(2,"0")}</span><div><h3>${title}</h3><p>${body}</p></div></article>`).join("");
  const choosePoints = ["毎月のデータ使用量・通話量を確認する","月額料金だけでなく初期費用・利用条件を比較する","端末・SIMの対応状況を確認する","支払い方法・申し込み方法を確認する"].map((text,i)=>`<li><span>${String(i+1).padStart(2,"0")}</span>${text}</li>`).join("");
  const faqs = [
    ["MNPを利用すると電話番号は変わりますか？","MNPが完了すると、現在利用している電話番号を乗り換え先でも継続して利用できます。"],
    ["MNPワンストップなら予約番号は不要ですか？","MNPワンストップに対応する事業者間で手続きを行う場合、原則として予約番号の取得は不要です。対応状況や手続き方法は、乗り換え先の案内をご確認ください。"],
    ["MNP予約番号の有効期限は何日ですか？","予約番号の有効期限は通常15日間です。乗り換え先によって申し込み時に必要な残り日数が定められている場合があるため、事前にご確認ください。"],
    ["予約番号を取得したら、今の携帯電話はすぐに解約されますか？","予約番号を取得しただけでは、通常、現在の契約は解約されません。乗り換え先での開通・回線切り替え完了時に契約が終了するのが一般的です。"],
    ["MNPを利用する際に手数料はかかりますか？","MNP転出費用のほか、乗り換え先の契約事務手数料、SIM発行・送料、最終月の料金などがかかる場合があります。両方の携帯電話会社の料金をご確認ください。"],
    ["今使っているスマートフォンをそのまま使えますか？","端末が乗り換え先の通信方式・周波数帯・SIMに対応していれば、継続して利用できる場合があります。端末の対応状況やSIMロックをご確認ください。"],
    ["端末代金を分割払い中でもMNPできますか？","分割払いの残債がある場合でも乗り換えできることがありますが、乗り換え後も端末代金の支払いが続く場合があります。契約中の携帯電話会社へご確認ください。"],
    ["MNPをすると写真やアプリのデータは消えますか？","MNPによって電話番号は引き継がれますが、写真・連絡先・アプリなどの端末内データは別途移行が必要です。手続き前にバックアップをご確認ください。"],
    ["データ通信専用SIMでもMNPできますか？","MNPは携帯電話番号を引き継ぐ制度です。データ通信専用SIMへの転入可否は、乗り換え先のサービス内容をご確認ください。"],
    ["未払い料金がある場合でもMNPできますか？","未払いがある場合、手続きに影響する可能性があります。現在の契約状況やお支払い状況を、契約中の携帯電話会社へご確認ください。"],
    ["MNPの手続き中に通信できない時間はありますか？","回線の切り替え中に、一時的に通話やデータ通信をご利用いただけない場合があります。乗り換え先の案内に沿って手続きを行ってください。"]
  ].map(([q,a])=>`<details class="mnp-faq"><summary><span>Q</span><strong>${q}</strong><b aria-hidden="true">＋</b></summary><p>${a}</p></details>`).join("");
  const tocItems = [["MNPとは？","mnp-about"],["手続き方法","mnp-methods"],["事前準備","mnp-checklist"],["乗り換え手順","mnp-flow"],["メリット","mnp-benefits"],["費用","mnp-costs"],["注意点","mnp-cautions"],["選び方","mnp-choice"],["よくある質問","mnp-faq"]];
  const toc = tocItems.map(([label,id],i)=>`<a data-section-link href="#${id}"><span>${String(i+1).padStart(2,"0")}</span>${label}</a>`).join("");
  return `<article class="mnp-page">
    <header class="mnp-hero"><div class="container mnp-hero-inner"><span class="mnp-eyebrow">OPEN SIM / MNP GUIDE</span><h1>MNPについて</h1><div class="mnp-hero-callout"><strong>電話番号をそのままに、OPEN SIMへの乗り換えを検討中の方へ</strong><p>料金プランやお申し込み条件を確認し、ご利用中の番号を引き継げるかチェックしましょう。</p><div><a data-route href="${routeHref("/plans/")}">料金・プランを見る <span aria-hidden="true">→</span></a><a data-route href="${routeHref("/application/flow/")}">OPEN SIMへ申し込む <span aria-hidden="true">→</span></a></div></div></div><i class="mnp-hero-geometry" aria-hidden="true"></i></header>
    <div class="container mnp-breadcrumb"><a data-route href="#/">トップ</a><span>›</span><a data-route href="${routeHref("/plans/")}">料金・プラン</a><span>›</span><span aria-current="page">MNPについて</span></div>
    <div class="container mnp-layout"><aside class="mnp-sidebar"><nav class="mnp-toc" aria-label="記事の目次"><h2>目次</h2>${toc}</nav></aside><details class="mnp-mobile-toc"><summary>目次を開く <span aria-hidden="true">＋</span></summary><nav aria-label="記事の目次">${toc}</nav></details><main class="mnp-article">
      <section class="mnp-article-intro"><span class="mnp-eyebrow">MNP GUIDE</span><h2>MNPとは？電話番号を変えずに乗り換える方法・手順と注意点</h2><p>MNP（エムエヌピー）とは、現在使っている携帯電話番号を変えずに、別の携帯電話会社へ乗り換えられる制度です。</p><p>現在は、MNP予約番号を取得する従来の方法に加え、対応事業者間であれば予約番号の取得が不要な「MNPワンストップ」も利用できます。</p><div class="mnp-article-callout"><strong>電話番号をそのままに、OPEN SIMへの乗り換えを検討中の方へ</strong><p>料金プランやお申し込み条件を確認し、ご利用中の番号を引き継げるかチェックしましょう。</p><a data-route href="${routeHref("/plans/")}">料金・プランを見る <span aria-hidden="true">→</span></a><a data-route href="${routeHref("/application/flow/")}">OPEN SIMへ申し込む <span aria-hidden="true">→</span></a></div></section>
      <section id="mnp-about" class="mnp-article-section"><span class="mnp-section-number">01</span><h2>MNPとは？電話番号をそのまま引き継げる仕組み</h2><p>MNPは「Mobile Number Portability」の略で、日本語では「携帯電話番号ポータビリティ」と呼ばれます。</p><p>携帯電話会社を変更しても、現在利用している携帯電話番号を継続して使える仕組みです。</p><h3>MNPで引き継げるもの・引き継げないもの</h3>${makeTable(["項目","MNP後の扱い","確認ポイント"],[["携帯電話番号","引き継げる","乗り換え先がMNP転入を受け付けているか確認"],["SMS認証","基本的に利用可能","サービスごとの案内を確認"],["写真・連絡先・アプリ","MNPだけでは移行されない","必要なデータを別途バックアップ・移行"],["キャリアメール","原則そのままでは使えない","継続利用の条件や代替メールを確認"],["ポイント・家族割","引き継げない場合がある","失効や割引終了の条件を確認"],["キャリア決済","利用できなくなる場合がある","継続中の支払い・購入サービスを確認"]])}<div class="mnp-definition-note"><strong>新規契約・機種変更との違い</strong><p>MNPは、現在の電話番号を引き継いで携帯電話会社を変更する手続きです。新しい電話番号で契約する「新規契約」や、同じ携帯電話会社のまま端末を変更する「機種変更」とは異なります。</p></div></section>
      <section id="mnp-methods" class="mnp-article-section"><span class="mnp-section-number">02</span><h2>MNPの手続き方法は2種類</h2><p>乗り換え先や現在利用中の携帯電話会社の対応状況により、手続き方法を選びます。</p><div class="mnp-method-cards"><article><span>01</span><h3>MNPワンストップ方式</h3><h4>予約番号の取得が原則不要</h4><p>乗り換え先のWebサイトから手続きを開始し、転出元のWebサイトで本人認証などを行います。</p></article><article><span>02</span><h3>MNP予約番号方式</h3><h4>事前に予約番号を取得</h4><p>現在の携帯電話会社でMNP予約番号を取得し、乗り換え先の申し込み時に入力します。</p></article></div>${makeTable(["比較項目","ワンストップ","予約番号方式"],[["予約番号","原則不要","事前取得"],["申し込み","転入先から開始","転出元で取得後に申し込み"],["有効期限","なし","通常15日間"]])}<p class="mnp-muted-note">※ MNPワンストップは、対応する事業者・申し込み窓口の組み合わせで利用できます。対応状況をご確認ください。</p></section>
      <section id="mnp-checklist" class="mnp-article-section"><span class="mnp-section-number">03</span><h2>MNPを申し込む前に準備すること</h2><h3>お申し込み前のチェックリスト</h3><p>事前に確認しておくと、手続きをスムーズに進められます。</p><div class="mnp-check-progress"><strong><span data-mnp-count>0</span> / 8 項目確認済み</strong><span><b data-mnp-progress></b></span><em data-mnp-percent>0%</em></div><div class="mnp-checklist">${checkItems}</div></section>
      <section id="mnp-flow" class="mnp-article-section"><span class="mnp-section-number">04</span><h2>MNPを利用した乗り換え手順</h2><p>ご利用の携帯電話会社や申し込み方法によって、手順が異なります。</p><div class="mnp-flow-grid">${flowCards}</div><div class="mnp-flow-common"><span>C</span><div><h3>回線切り替え・開通後の初期設定</h3><p>申し込み後、案内に沿って回線を切り替え、端末の初期設定を行います。</p><div class="mnp-flow-options"><article><strong>SIMカードの場合</strong><p>端末の電源を切り、SIMカードを正しい向きで取り付けます。</p></article><article><strong>eSIMの場合</strong><p>案内に従ってプロファイルをダウンロード・インストールします。</p></article></div><h4>最後に確認すること</h4><ul><li>必要に応じてAPN設定を行う</li><li>モバイルデータ通信を確認する</li><li>音声通話・SMSが利用できるか確認する</li></ul></div></div><div class="mnp-inline-cta"><p>OPEN SIMへのお申し込み条件・手順をご確認ください。</p><a data-route href="${routeHref("/application/flow/")}">お申し込みの流れを見る <span aria-hidden="true">→</span></a></div></section>
      <section id="mnp-benefits" class="mnp-article-section"><span class="mnp-section-number">05</span><h2>MNPを利用するメリット</h2><div class="mnp-benefit-grid">${benefits}</div></section>
      <section id="mnp-costs" class="mnp-article-section"><span class="mnp-section-number">06</span><h2>MNPにかかる費用</h2><p>MNPそのものだけでなく、乗り換え元の最終請求と乗り換え先の初期費用も確認しましょう。</p>${makeTable(["費用項目","内容・確認ポイント"],[["MNP転出費用","利用者負担料金は原則無料。発行方法によって確認。"],["契約事務手数料","乗り換え先で発生する場合がある。"],["SIM発行・送料","SIMカード・eSIMの発行や配送費用。"],["最終月額料金","日割りの有無やオプション料金を確認。"],["端末代金の残債","乗り換え後も支払いが続く場合がある。"],["解約金・解除料","契約時期やプランによって異なる。"]])}<p class="mnp-muted-note">費用や適用条件は、契約中の携帯電話会社と乗り換え先の案内をご確認ください。</p></section>
      <section id="mnp-cautions" class="mnp-article-section"><span class="mnp-section-number">07</span><h2>MNPを利用する際の注意点</h2><div class="mnp-caution-list">${cautions}</div></section>
      <section id="mnp-choice" class="mnp-article-section"><span class="mnp-section-number">08</span><h2>MNPの乗り換え先を選ぶポイント</h2><ul class="mnp-choice-list">${choosePoints}</ul></section>
      <section id="mnp-faq" class="mnp-article-section"><span class="mnp-section-number">09</span><h2>MNPに関するよくある質問</h2><div class="mnp-faq-list">${faqs}</div></section>
      <section class="mnp-final-cta"><span class="mnp-eyebrow">OPEN SIM × MNP</span><h2>今の電話番号を引き継いで、通信サービスを見直しませんか？</h2><p>OPEN SIMへのMNP申し込みに必要な条件・手順をご確認のうえ、お申し込みへお進みください。</p><div><a data-route href="${routeHref("/application/flow/")}">MNPで申し込む <span aria-hidden="true">→</span></a><a data-route href="${routeHref("/plans/")}">OPEN SIMの料金を見る <span aria-hidden="true">→</span></a></div></section>
    </main><aside class="mnp-related"><h2>関連情報</h2><a data-route href="${routeHref("/plans/")}">料金プラン</a><a data-route href="${routeHref("/features/coverage/")}">対応端末・通信エリア</a><a data-route href="${routeHref("/support/apn/")}">APN設定</a><a data-route href="${routeHref("/application/flow/")}">お申し込みガイド</a><a data-route href="${routeHref("/support/faq/")}">サポート・FAQ</a></aside></div>
  </article>`;
}

function initMnpChecklist() {
  const root = document.querySelector(".mnp-page");
  if (!root) return;
  const inputs = [...root.querySelectorAll("[data-mnp-check]")];
  const count = root.querySelector("[data-mnp-count]");
  const progress = root.querySelector("[data-mnp-progress]");
  const percent = root.querySelector("[data-mnp-percent]");
  const update = () => {
    const checked = inputs.filter(input => input.checked).length;
    const value = Math.round(checked / inputs.length * 100);
    count.textContent = checked;
    progress.style.width = `${value}%`;
    percent.textContent = `${value}%`;
  };
  inputs.forEach(input => input.addEventListener("change", update));
}

function planChangePage() {
  const table = (heads, rows) => `<div class="change-table-wrap"><table><thead><tr>${heads.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const scenarios = [
    ["データ容量が足りなくなったとき", "動画や音楽のストリーミング、SNS、オンライン会議、地図アプリなどの利用が増えると、これまでのデータ容量では足りなくなる場合があります。毎月のようにデータ容量が不足する場合は、現在の利用量を確認し、余裕のある容量のプランへの変更を検討しましょう。"],
    ["データ容量が毎月余っているとき", "自宅や職場などでWi-Fiを利用する時間が増えた場合、契約中のデータ容量を使いきれないことがあります。毎月のデータ利用量を確認し、実際の使い方に合った容量へ見直すことで、月額料金を抑えられる可能性があります。"],
    ["生活スタイルや利用環境が変わったとき", "引っ越し、勤務形態の変更、通学・通勤ルートの変化、旅行や外出の頻度などによって、スマートフォンのデータ利用量は変わります。以前と同じプランが現在の使い方に合っているか、定期的に確認することをおすすめします。"]
  ].map(([h,p],i)=>`<article class="change-scenario"><span>0${i+1}</span><h3>${h}</h3><p>${p}</p></article>`).join("");
  const steps = [
    ["現在の契約内容を確認する","現在の料金プラン、月額料金、データ容量、直近のデータ利用量を確認します。"],
    ["変更したいプランを選ぶ","利用状況に合わせて、変更後のデータ容量と月額料金、適用条件を比較します。"],
    ["変更内容・適用時期を確認する","新しいプランの適用開始日、申込受付期限、手数料の有無、変更後の請求内容を確認します。"],
    ["変更を申し込む","画面または案内に従って必要事項を入力し、選択したプランと申込内容に誤りがないか確認してから手続きを完了します。"],
    ["変更完了を確認する","申込完了画面や登録メールなどで受付状況を確認します。変更が適用された後は、マイページ等で新しいプラン内容をご確認ください。"]
  ].map(([h,p],i)=>`<li><span>STEP ${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join("");
  const cautions = [
    ["毎月のデータ利用量を確認する","直近数か月の利用量を確認し、一時的な増減なのか、継続的な変化なのかを把握しましょう。"],
    ["変更後の月額料金を確認する","基本料金だけでなく、オプション料金や割引適用条件も含めて確認してください。"],
    ["申込期限と適用開始日を確認する","受付期間を過ぎると、希望する月から変更できない場合があります。"],
    ["申込後のキャンセル・再変更の可否を確認する","一度申し込むと、取り消しや同月内の再変更ができない場合があります。"],
    ["データ容量の繰り越し・残量の扱いを確認する","変更前に残っているデータ容量が、変更後に引き継がれるかどうかは利用条件をご確認ください。"],
    ["キャンペーン・割引への影響を確認する","プラン変更によって、適用中の割引やキャンペーンの条件が変わる場合があります。"],
    ["SIMの再発行が必要か確認する","通常のプラン変更で対応できる内容か、別途SIM関連の手続きが必要かを確認しましょう。"]
  ].map(([h,p],i)=>`<li><span>0${i+1}</span><div><strong>${h}</strong><p>${p}</p></div></li>`).join("");
  const questions = [
    ["プラン変更はどこから申し込めますか？","OPEN SIMが案内するマイページまたは指定の申込窓口をご利用ください。実際の受付方法は、契約内容や提供中の手続きによって異なる場合があります。"],
    ["データ容量を増やすことはできますか？","変更可能なプランや受付条件をご確認ください。現在のデータ利用量と、変更後の容量・月額料金を比較したうえでお申し込みください。"],
    ["データ容量を減らすことはできますか？","変更可能なプランや受付条件をご確認ください。毎月の利用量や、変更後の料金・適用時期を確認してからお手続きください。"],
    ["プラン変更は申し込んだ当日から適用されますか？","適用時期は申込日や受付期間、変更するプランの条件によって異なります。マイページや申込画面に表示される適用開始日をご確認ください。"],
    ["プラン変更に手数料はかかりますか？","変更内容によって異なる場合があります。申込画面または料金案内に表示される変更手数料やSIM関連費用をご確認ください。"],
    ["申し込み後にプラン変更をキャンセルできますか？","申込後のキャンセル可否や期限は、手続き内容によって異なります。お申し込み前に画面に表示される条件をご確認ください。"],
    ["1か月に何度でもプラン変更できますか？","変更回数の条件は契約内容や受付方法によって異なる場合があります。マイページまたは申込画面でご確認ください。"],
    ["プラン変更をすると電話番号は変わりますか？","料金プランの変更と電話番号の変更は別の手続きです。お申し込み内容に電話番号変更が含まれるか、手続き画面をご確認ください。"],
    ["データ通信専用プランと音声通話専用プランを切り替えられますか？","OPEN SIMはデータ通信と音声通話をご利用いただけるSIMサービスを提供しています。データ専用・音声専用への切り替えではなく、提供中の料金プランと利用条件をご確認ください。"],
    ["プラン変更をすると、SIMカードを交換する必要がありますか？","データ容量の変更とSIMカードの再発行・交換は別の手続きです。SIMの種類や端末を変更する場合は、必要な手続きと費用を事前にご確認ください。"]
  ].map(([q,a])=>`<details class="change-faq"><summary><span>Q</span><strong>${q}</strong><b aria-hidden="true">＋</b></summary><p>${a}</p></details>`).join("");
  const tocData = [["プラン変更とは？","change-about"],["検討するタイミング","change-timing"],["変更前に確認する内容","change-before"],["手続き方法","change-steps"],["適用時期","change-date"],["手数料","change-fee"],["注意点","change-cautions"],["よくある質問","change-faq"]];
  const toc = tocData.map(([label,id],i)=>`<a href="#${id}"><span>0${i+1}</span>${label}</a>`).join("");
  return `<article class="plan-change-page"><header class="change-hero"><div class="container change-hero-inner"><span class="change-eyebrow">OPEN SIM / PLAN GUIDE</span><h1>プラン変更</h1><h2>今の使い方に合ったプランへ。</h2><div class="change-hero-actions"><a data-route href="${routeHref("/plans/")}">料金プランを確認する <span>→</span></a></div></div><i aria-hidden="true"></i></header>
  <div class="container change-breadcrumb"><a data-route href="#/">トップ</a><span>›</span><a data-route href="${routeHref("/plans/")}">料金・プラン</a><span>›</span><span>プラン変更</span></div>
  <div class="container change-layout"><aside class="change-toc"><strong>目次</strong>${toc}</aside><details class="change-mobile-toc"><summary>目次 <span>＋</span></summary><nav>${toc}</nav></details><main class="change-article">
    <section class="change-intro"><span class="change-eyebrow">PLAN CHANGE GUIDE</span><h2>プラン変更の方法｜データ容量の見直し・手続き・注意点</h2><p>スマートフォンの使い方や生活スタイルが変わると、毎月必要なデータ容量も変わることがあります。動画やSNSを利用する機会が増えてデータ容量が足りなくなった場合や、毎月データが余っていて月額料金を見直したい場合は、現在の利用状況に合った料金プランへの変更をご検討ください。</p><p>OPEN SIMでは、データ通信と音声通話をご利用いただけるSIMサービスを提供しています。本ページでは、プラン変更を検討する際に確認したい内容、手続きの流れ、適用時期、費用、注意点についてご案内します。</p><div class="change-callout"><strong>今の使い方に合ったプランを確認しましょう</strong><p>各プランのデータ容量・月額料金・利用条件を確認してから変更手続きを進めましょう。</p><div><a data-route href="${routeHref("/plans/")}">料金プランを確認する　›</a><a data-route href="${routeHref("/mypage/")}">マイページへログイン　›</a></div></div></section>
    <section class="change-section" id="change-about"><span class="change-number">01</span><h2>プラン変更とは？</h2><p>プラン変更とは、現在ご契約中の料金プランから、データ容量や月額料金などが異なる別のプランへ変更する手続きです。毎月のデータ利用量に合わせてプランを見直すことで、容量不足を防いだり、使いきれないデータ容量に対する支出を見直したりできます。</p><p>たとえば、動画視聴やオンラインサービスの利用が増えた場合は、現在よりデータ容量の大きいプランへの変更を検討できます。一方、Wi-Fiを利用する機会が増え、モバイルデータ通信の使用量が減った場合は、容量の小さいプランが適していることもあります。</p><div class="change-note"><strong>OPEN SIMのサービスについて</strong><p>OPEN SIMは、データ通信専用SIMと音声通話専用SIMを別々に選ぶサービスではありません。プラン変更の際は、データ専用・音声専用への切り替えではなく、提供中の料金プランとその利用条件をご確認ください。</p></div></section>
    <section class="change-section" id="change-timing"><span class="change-number">02</span><h2>プラン変更を検討するタイミング</h2><div class="change-scenario-grid">${scenarios}</div></section>
    <section class="change-section" id="change-before"><span class="change-number">03</span><h2>プラン変更で確認したい内容</h2><h3>データ容量の変更</h3><p>プランごとに利用できるデータ容量や月額料金が異なる場合があります。変更を申し込む前に、変更後のデータ容量、月額料金、通信に関する条件を確認してください。</p><h3>SIMの再発行・利用形態の変更が必要な場合</h3><p>データ容量の変更と、SIMカードの再発行・交換などを伴う手続きは、同じものではありません。</p><p>端末の変更、SIMカードの紛失・故障、SIMカードからeSIMへの変更などを希望する場合は、通常のプラン変更とは別の手続きが必要になることがあります。</p><p>変更内容によっては、対応可否や手数料、利用開始までの期間が異なる場合があります。該当する場合は、手続きを始める前にサポート窓口へご確認ください。</p><h3>変更前と変更後の違いを確認する</h3><p>プラン名やデータ容量だけでなく、月額料金、適用開始日、データ容量の扱い、割引・キャンペーンの適用条件なども確認しましょう。変更後の条件を理解したうえで申し込むことが大切です。</p></section>
    <section class="change-section" id="change-steps"><span class="change-number">04</span><h2>プラン変更の手続き方法</h2><p>プラン変更を申し込む際は、OPEN SIMが案内するマイページまたは指定の申込窓口をご利用ください。実際の画面や受付方法は、契約内容や提供中の手続きによって異なる場合があります。</p><ol class="change-steps">${steps}</ol><div class="change-note"><strong>お申し込み前に</strong><p>変更内容を確定する前に、プラン名・データ容量・月額料金・適用開始日をもう一度ご確認ください。</p></div></section>
    <section class="change-section" id="change-date"><span class="change-number">05</span><h2>プラン変更はいつから適用される？</h2><p>プラン変更が適用される時期は、申込日や受付期間、変更するプランの条件によって異なります。申込当日から変更される場合もあれば、翌月など指定された時期から適用される場合もあります。</p><p>また、月末・月初など申込時期によって受付条件が異なる場合や、申込後の変更・キャンセルができない場合もあります。変更を希望する場合は、マイページや申込画面に表示される受付期限と適用開始日を必ずご確認ください。</p><div class="change-date-highlight"><span>確認ポイント</span><strong>「いつ申し込めば、いつから新しいプランになるか」を確認してから手続きを進めましょう。</strong></div></section>
    <section class="change-section" id="change-fee"><span class="change-number">06</span><h2>プラン変更に手数料はかかる？</h2><p>プラン変更にかかる費用は、変更する内容によって異なります。データ容量や料金プランのみを変更する場合と、SIMカードの再発行・交換などを伴う場合では、手数料の取り扱いが異なることがあります。</p><p>手続き前に、変更手数料、SIM発行・再発行に関する費用、変更後の月額料金を確認してください。費用が発生する場合は、申込画面またはOPEN SIMの料金案内に表示される金額をご確認のうえ、お手続きください。</p>${table(["変更内容の例","確認する費用・条件"],[["データ容量・料金プランの変更","プラン変更手数料の有無、変更後の月額料金、適用開始日"],["SIMカードの再発行・交換","SIM再発行／交換手数料、配送の有無、利用開始までの期間"],["SIMカード・eSIMの切り替え","対応端末、切り替え可否、発行手数料、設定方法"],["その他の契約内容変更","変更可否、必要書類、本人確認、手数料・適用条件"]])}</section>
    <section class="change-section" id="change-cautions"><span class="change-number">07</span><h2>プラン変更前に確認しておきたい注意点</h2><ul class="change-cautions">${cautions}</ul></section>
    <section class="change-section" id="change-faq"><span class="change-number">08</span><h2>プラン変更に関するよくある質問</h2><div class="change-faq-list">${questions}</div></section>
    <section class="change-final"><span class="change-eyebrow">YOUR PLAN, YOUR WAY</span><h2>今の使い方に合ったプランへ見直しましょう</h2><p>スマートフォンの利用状況は、生活スタイルや通信環境の変化によって変わります。データ容量が足りないときも、余っているときも、毎月のデータ利用量と料金を確認し、現在の使い方に合ったプランを選ぶことが大切です。</p><p>プラン変更を申し込む前に、変更後のデータ容量・月額料金・適用開始日・手数料・キャンセル条件をご確認ください。ご不明な点がある場合は、手続きを進める前にOPEN SIMサポートまでお問い合わせください。</p><h3>あなたの使い方に合ったプランを選びましょう</h3><p>各プランの内容を比較し、条件をご確認のうえお申し込みください。</p><div><a data-route href="${routeHref("/plans/")}">料金プランを見る　›</a><a data-route href="${routeHref("/mypage/")}">マイページで変更手続きを確認する　›</a></div></section>
  </main></div></article>`;
}

function cancellationPage() {
  const alternatives = [
    ["毎月の通信料金を抑えたい", "現在のプランや月額料金を見直してみましょう。"],
    ["データ容量が合わなくなった", "毎月の利用量に合わせて、料金プランの変更を検討できます。"],
    ["支払い方法を見直したい", "現在利用できるお支払い方法をご確認ください。"]
  ].map(([h,p],i)=>`<article class="cancel-alternative"><span>0${i+1}</span><h3>${h}</h3><p>${p}</p></article>`).join("");
  const values = [
    ["無理なく、続けられること。","毎月の負担を考えながら、自分に合った通信プランを利用する。"],
    ["日々の利用を、積み重ねること。","継続的な利用とお支払いを通じて、新しい利用実績を築いていく。"],
    ["未来の選択肢を広げること。","将来、お客様が自分に合った通信サービスを選べる可能性を大切にする。"]
  ].map(([h,p],i)=>`<article class="cancel-value"><span>0${i+1}</span><h3>${h}</h3><p>${p}</p></article>`).join("");
  const mnpSteps = [
    ["乗り換え先の対応状況を確認","乗り換え先がMNPワンストップに対応しているかをご確認ください。"],
    ["MNPの手続きを行う","MNPワンストップが利用できない場合は、OPEN SIM所定の方法でMNP予約番号を取得し、乗り換え先へお申し込みください。"],
    ["乗り換え先で回線を開通","乗り換え先で開通手続きが完了すると、原則としてOPEN SIMの回線は自動的に解約となります。別途、通常解約を行わないでください。"]
  ].map(([h,p],i)=>`<li><span>STEP 0${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join("");
  const cancelSteps = [
    "マイページまたは指定窓口から解約手続きを開始します。",
    "契約内容・注意事項を確認し、画面の案内に沿ってお申し込みください。",
    "解約完了の通知やサービス終了日をご確認ください。"
  ].map((p,i)=>`<li><span>0${i+1}</span><p>${p}</p></li>`).join("");
  const afterCards = [
    ["SIMカード","返却・処分方法を確認"],
    ["最終請求","最終月の請求内容を確認"],
    ["残りのお支払い","端末代金・オプションを確認"]
  ].map(([h,p])=>`<article><h3>${h}</h3><p>${p}</p></article>`).join("");
  const faqs = [
    ["電話番号をそのまま他社で使いたい場合は、解約手続きが必要ですか？","電話番号を引き継ぐ場合は、通常解約ではなくMNP転出の手続きを行ってください。乗り換え先で回線が開通すると、原則としてOPEN SIMの回線は自動的に解約となります。"],
    ["MNPワンストップは利用できますか？","利用可否は転出元・転入先の対応状況や契約条件によって異なります。OPEN SIMの最新の案内と、乗り換え先の手続き画面をご確認ください。"],
    ["解約した後も端末代金の支払いは続きますか？","端末代金のお支払いが残っている場合、解約後もお支払いが続くことがあります。契約内容と解約後の請求をご確認ください。"],
    ["月の途中で解約した場合、月額料金は日割りになりますか？","日割りの有無は契約内容や料金条件によって異なります。お手続き前に料金案内またはサポート窓口でご確認ください。"],
    ["SIMカードは返却する必要がありますか？","返却の要否や処分方法は、SIMの種類や契約条件によって異なります。解約完了時の案内をご確認ください。"]
  ].map(([q,a])=>`<details class="cancel-faq"><summary><span>Q</span><strong>${q}</strong><b aria-hidden="true">＋</b></summary><p>${a}</p></details>`).join("");
  return `<article class="cancellation-page"><header class="cancel-hero"><div class="container cancel-hero-inner"><span class="cancel-eyebrow">SUPPORT GUIDE</span><h1>解約・MNP転出</h1><h2>OPEN SIMの解約・MNP転出について</h2><p>OPEN SIMのご利用を終了する場合は、電話番号を引き継いで他社へ乗り換える「MNP転出」と、電話番号を引き継がずに終了する「解約」で手続きが異なります。</p><p>ご希望に合わせて、該当する方法をご確認ください。</p></div><i aria-hidden="true"></i></header>
  <div class="container cancel-breadcrumb"><a data-route href="#/">トップ</a><span>›</span><a data-route href="${routeHref("/plans/")}">料金・プラン</a><span>›</span><span>解約・MNP転出</span></div>
  <div class="container cancel-content">
    <section class="cancel-retention"><span class="cancel-eyebrow">BEFORE YOU CANCEL</span><h2>解約の前に、今のプランを見直してみませんか？</h2><p>通信サービスを見直したいと感じたとき、必ずしも解約が必要とは限りません。</p><p>データ容量や毎月の料金、お支払い方法などを見直すことで、今の生活に合った使い方を続けられる場合があります。</p><p>OPEN SIMでは、お客様のご利用状況に合わせたプランをご確認いただけます。</p><h3>こんなお悩みはありませんか？</h3><div class="cancel-alternative-grid">${alternatives}</div><div class="cancel-inline-links"><a data-route href="${routeHref("/plans/")}">料金プランを確認する　›</a><a data-route href="${routeHref("/plans/payment/")}">お支払い方法を確認する　›</a></div></section>
    <section class="cancel-brand"><span class="cancel-eyebrow">OUR COMMITMENT</span><h2>続けることで、広がる未来があります。</h2><p>OPEN SIMは、通信サービスを提供するだけでなく、お客様が日々の生活の中で安心して通信を利用し続けられることを大切にしています。</p><p>無理のない料金でサービスを継続し、毎月のお支払いを積み重ねていくこと。その一つひとつの利用実績が、これからの通信サービス選びにつながる可能性があります。</p><p>私たちは、お客様が将来、より幅広い通信サービスを選べるようになることを願っています。</p><div class="cancel-value-grid">${values}</div><figure class="cancel-brand-poster"><img src="assets/cancel-brand-commitment.png" alt="お客様に丁寧にお辞儀をするスタッフ" loading="lazy"><figcaption><span>OPEN SIM｜私たちの想い</span><p>私たちは、お客様にOPEN SIMを使い続けていただくことだけを目指しているわけではありません。<br>いつか、お客様がより多くの選択肢の中から、自分に合った通信サービスを選べるようになること。それも、私たちが大切にしている未来です。</p><strong>通信から、もう一度はじめる。<br><em>そして、その先の選択肢へ。</em></strong></figcaption></figure></section>
    <section class="cancel-procedures"><span class="cancel-eyebrow">YOUR OPTIONS</span><h2>ご希望に合わせて、お手続き方法をお選びください。</h2><p>OPEN SIMのご利用を終了する場合は、電話番号を引き継ぐかどうかによって手続きが異なります。</p><div class="cancel-choice-grid"><article><span>01｜MNP転出</span><small>電話番号を引き継ぐ</small><h3>電話番号をそのまま他社で使いたい方</h3><p>現在の電話番号を引き継いで、他社の通信サービスへ乗り換える手続きです。</p><a href="#cancel-mnp">MNP転出の流れを見る　↓</a></article><article><span>02｜通常解約</span><small>電話番号を引き継がない</small><h3>OPEN SIMの利用を終了したい方</h3><p>電話番号を引き継がずに、OPEN SIMの通信サービスを終了する手続きです。</p><a href="#cancel-standard">通常解約の流れを見る　↓</a></article></div><h3 class="cancel-table-heading">解約・MNP転出の違い</h3><div class="cancel-table-wrap"><table><thead><tr><th>手続き</th><th>電話番号</th><th>手続き後</th></tr></thead><tbody><tr><td>MNP転出</td><td>引き継ぐ</td><td>乗り換え先で開通すると、原則としてOPEN SIMの回線は解約となります。</td></tr><tr><td>通常解約</td><td>引き継がない</td><td>解約後、現在の電話番号は利用できなくなります。</td></tr></tbody></table></div></section>
    <section class="cancel-section" id="cancel-mnp"><span class="cancel-number">01</span><h2>電話番号を引き継いで、他社へ乗り換える場合</h2><p>現在の電話番号を他社でも利用する場合は、MNPによるお乗り換え手続きを行ってください。</p><ol class="cancel-steps">${mnpSteps}</ol><aside class="cancel-warning"><strong>ご注意ください</strong><p>MNPワンストップの利用可否、MNP予約番号の発行方法・有効期限、受付時間は、転出元・転入先の対応状況や契約条件によって異なります。OPEN SIMの最新の案内をご確認ください。</p></aside></section>
    <section class="cancel-section" id="cancel-standard"><span class="cancel-number">02</span><h2>電話番号を引き継がずに利用を終了する場合</h2><p>電話番号を引き継がずに利用を終了する場合は、OPEN SIM所定の解約窓口からお手続きください。</p><ol class="cancel-standard-steps">${cancelSteps}</ol><aside class="cancel-warning"><strong>解約前に必ずご確認ください</strong><p>解約の申込後は、手続きの取消しができない場合があります。電話番号を引き継ぐ予定がある場合は、通常解約ではなくMNP転出をお選びください。</p></aside></section>
    <section class="cancel-section"><span class="cancel-number">03</span><h2>解約後にご確認いただきたいこと</h2><p>解約後は、OPEN SIMの通信サービスをご利用いただけなくなります。</p><p>SIMカードの返却・処分方法、最終請求、オプションサービスや端末代金のお支払いについては、契約内容および解約完了時の案内をご確認ください。</p><div class="cancel-after-grid">${afterCards}</div></section>
    <section class="cancel-section"><span class="cancel-number">04</span><h2>よくあるご質問</h2><div class="cancel-faq-list">${faqs}</div></section>
    <section class="cancel-support"><span class="cancel-eyebrow">SUPPORT</span><h2>お手続きについてご不明な点はありませんか？</h2><p>解約・MNPに関するご質問は、サポート窓口までお問い合わせください。</p><a data-route href="${routeHref("/support/contact/")}">サポートへ問い合わせる　›</a></section>
  </div></article>`;
}

function initPriceSimulator() {
  const root = document.querySelector(".price-simulator");
  if (!root) return;
  const plan = root.querySelector("[data-plan-fee]");
  const call = root.querySelector("[data-call-fee]");
  const checks = [...root.querySelectorAll("[data-fee-option]")];
  const total = root.querySelector("[data-total-fee]");
  const yen = value => Number(String(value).replace(/[^\d.-]/g, "")) || 0;
  const update = () => { total.textContent = (yen(plan.value) + yen(call.value) + checks.reduce((sum, input) => sum + (input.checked ? yen(input.value) : 0), 0)).toLocaleString("ja-JP"); };
  root.addEventListener("change", update);
  root.querySelector("[data-price-reset]").addEventListener("click", () => { plan.selectedIndex = 0; call.selectedIndex = 0; checks.forEach(input => input.checked = false); update(); });
}

function pageContent(page) {
  const group = page.group;
  const related = pages.filter(item => item.group === group && item.path !== page.path);
  const statusText = page.status === "待確認" ? "このページは掲載内容を確認中です。" : page.status === "対象外" ? "このページから既存のサービスへご案内する想定です。" : "このページの詳しい内容は、Open SIMの正式情報を確認しながら追加します。";
  const statusNote = page.note ? `<p>${esc(page.note)}</p>` : "<p>料金、利用条件、手続き方法などの詳細は、確認できた情報に基づいて掲載します。</p>";
  const relatedMarkup = related.length ? `<section class="page-next"><h2>${esc(group)}の関連ページ</h2><div class="link-grid">${related.slice(0, 6).map(item => `<a class="link-card" data-route href="${routeHref(item.path)}"><h3>${esc(item.name)}</h3><p>${esc(item.purpose)}</p><span class="card-arrow">ページを見る <span aria-hidden="true">→</span></span></a>`).join("")}</div></section>` : "";
  const callout = group === "サポート" ? findPage("/support/contact/") : group === "お申し込み" ? findPage("/application/flow/") : findPage("/plans/");
  const ctaText = group === "サポート" ? "お問い合わせ" : group === "お申し込み" ? "ご利用の流れ" : "料金プランを見る";
  return `<section class="page-hero"><div class="container"><nav class="breadcrumbs" aria-label="パンくずリスト">${link(pages[0], "トップページ")}<span class="separator">›</span><span>${esc(group)}</span><span class="separator">›</span><span aria-current="page">${esc(page.name)}</span></nav><span class="eyebrow">${esc(group)}</span><h1>${esc(page.name)}</h1><p class="page-summary">${esc(page.purpose)}</p></div></section><section class="page-content"><div class="container"><div class="draft-notice"><span class="notice-icon" aria-hidden="true">i</span><div><strong>ページ構成を準備しています</strong>${statusNote}<p>${esc(statusText)}</p></div></div>${relatedMarkup}<div class="page-cta"><div><h2>詳しい情報をお探しですか？</h2><p>ご利用前に確認したいことは、こちらからご覧ください。</p></div>${link(callout, `${ctaText} →`, "button button-primary")}</div></div></section>`;
}

function initHomeCarousel() {
  if (homeCarouselTimer) clearInterval(homeCarouselTimer);
  homeCarouselTimer = null;
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll(".carousel-slide")];
  const dots = [...carousel.querySelectorAll(".carousel-dot")];
  if (slides.length < 2) return;
  let current = 0;
  const show = index => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
      slide.setAttribute("aria-hidden", String(i !== current));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === current);
      dot.setAttribute("aria-current", String(i === current));
    });
  };
  const start = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || homeCarouselTimer) return;
    homeCarouselTimer = window.setInterval(() => show(current + 1), 6000);
  };
  const stop = () => {
    if (homeCarouselTimer) window.clearInterval(homeCarouselTimer);
    homeCarouselTimer = null;
  };
  carousel.querySelector(".carousel-prev").addEventListener("click", () => show(current - 1));
  carousel.querySelector(".carousel-next").addEventListener("click", () => show(current + 1));
  dots.forEach(dot => dot.addEventListener("click", () => show(Number(dot.dataset.slideTo))));
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", event => {
    if (!carousel.contains(event.relatedTarget)) start();
  });
  let pointerStart = null;
  carousel.addEventListener("pointerdown", event => { pointerStart = event.clientX; });
  carousel.addEventListener("pointerup", event => {
    if (pointerStart === null) return;
    const distance = event.clientX - pointerStart;
    if (Math.abs(distance) > 45) show(current + (distance < 0 ? 1 : -1));
    pointerStart = null;
  });
  start();
}

function render() {
  const page = findPage(routeFromHash());
  document.title = page.path === "/" ? "OPEN SIM｜自分に合った通信を、わかりやすく。" : `${page.name}｜OPEN SIM`;
  main.innerHTML = page.kind === "home" ? homePage() : page.path === "/features/about/" ? aboutPage() : page.path === "/features/benefits/" ? featuresPage() : page.path === "/features/concept/" ? conceptPage() : page.path === "/features/voices/" ? voicesPage() : page.path === "/features/recommend/" ? recommendPage() : page.path === "/features/coverage/" ? coveragePage() : page.path === "/plans/" ? plansIndexPage() : page.path === "/plans/detail/" ? plansPage() : page.path === "/plans/esim/" ? esimPage() : page.path === "/plans/sim-card/" ? simCardPage() : page.path === "/plans/payment/" ? paymentPage() : page.path === "/plans/mnp-in/" ? mnpPage() : page.path === "/plans/change/" ? planChangePage() : page.path === "/plans/cancel-portout/" ? cancellationPage() : page.path === "/application/flow/" ? usageFlowPage() : page.path === "/application/preparation/" ? preparationPage() : page.path === "/application/identity-verification/" ? identityVerificationPage() : page.path === "/application/web/" ? webApplicationPage() : page.path === "/application/store/" ? storeApplicationPage() : page.path === "/application/receive-sim/" ? receiveSimPage() : page.path === "/application/after-application/" ? afterApplicationPage() : page.path === "/support/faq/" ? supportFaqPage() : page.path === "/support/apn/" ? apnGuidePage() : page.path === "/support/troubleshooting/" ? troubleshootingPage() : page.path === "/support/contact/" ? contactPage() : page.path === "/stores/" ? storesPage() : page.path === "/partners/" ? partnersPage() : page.path === "/business/" ? businessPage() : pageContent(page);
  initHomeCarousel();
  initContactForm();
  initPartnersForm();
  initTroubleshootingTabs();
  initPriceSimulator();
  initSimCardTabs();
  initPaymentStoreTabs();
  initMnpChecklist();
  document.querySelectorAll(".nav-group").forEach(details => details.open = false);
  document.querySelectorAll(".nav-dropdown a").forEach(anchor => {
    if (anchor.getAttribute("href") === routeHref(page.path)) anchor.setAttribute("aria-current", "page");
    else anchor.removeAttribute("aria-current");
  });
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");
    nav.classList.remove("is-open");
  }
  window.scrollTo({ top: 0, behavior: "auto" });
  if (page.path === "/support/faq/") {
    const category = new URLSearchParams(location.hash.split("?")[1] || "").get("category");
    if (category) requestAnimationFrame(() => document.getElementById(category)?.scrollIntoView({ behavior: "auto", block: "start" }));
  }
}

renderNavigation();
renderFooter();
render();
window.addEventListener("hashchange", render);

document.addEventListener("click", event => {
  const sectionLink = event.target.closest("a[data-section-link]");
  if (sectionLink) {
    event.preventDefault();
    const target = document.getElementById(sectionLink.getAttribute("href").slice(1));
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const routeLink = event.target.closest("a[data-route]");
  if (routeLink) {
    const url = new URL(routeLink.href);
    if (url.hash === location.hash) render();
    if (nav.contains(routeLink)) nav.classList.remove("is-open");
    return;
  }
  if (nav && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
    document.querySelectorAll(".nav-group").forEach(details => details.open = false);
  }
});

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "メニューを開く" : "メニューを閉じる");
  nav.classList.toggle("is-open", !expanded);
});
function troubleshootingPage() {
  const topics = [
    ["01", "インターネットに接続できない", "データ通信ができない、Webサイトが開かない場合"],
    ["02", "音声通話ができない", "電話を発信できない、着信できない場合"],
    ["03", "SMSを送受信できない", "SMSが届かない、認証コードを受信できない場合"],
    ["04", "eSIMの設定ができない", "QRコードを読み取れない、eSIMを追加できない場合"],
    ["05", "利用が一時停止された", "お支払いに関する案内を受け取った場合"],
    ["06", "SIMカード・端末を紛失した", "SIMやスマートフォンを紛失・盗難された場合"],
    ["07", "災害・緊急時のご案内", "緊急通報、緊急速報、災害時の備えについて"],
    ["08", "通信障害・メンテナンス情報", "OPEN SIMおよびネットワークの障害情報"],
    ["09", "JAPANローミングについて", "大規模災害等における非常時の通信について"]
  ];
  const tabs = [["index", "症状から探す", ""], ...topics.map(([id, title, description]) => [id, title, description])];
  const tabMarkup = tabs.map(([id, title]) => `<button class="trouble-tab${id === "index" ? " is-active" : ""}" type="button" role="tab" id="trouble-tab-${id}" aria-controls="trouble-panel-${id}" aria-selected="${id === "index"}" data-trouble-tab="${id}">${id === "index" ? "" : `<span>${id}</span>`}${esc(title)}</button>`).join("");
  const topicCards = topics.map(([id, title, description]) => `<button class="trouble-topic-card" type="button" data-trouble-select="${id}"><span>${id}</span><strong>${esc(title)}</strong><small>${esc(description)}</small><b aria-hidden="true">→</b></button>`).join("");
  const panel = (id, title, intro, content) => `<section class="trouble-panel" role="tabpanel" id="trouble-panel-${id}" aria-labelledby="trouble-tab-${id}" data-trouble-panel="${id}"${id === "index" ? "" : " hidden"}><header class="trouble-panel-heading"><span>${id === "index" ? "SUPPORT GUIDE" : `TROUBLESHOOTING / ${id}`}</span><h2>${esc(title)}</h2>${intro ? `<p>${esc(intro)}</p>` : ""}</header>${content}</section>`;
  const steps = rows => `<ol class="trouble-check-list">${rows.map((text, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span><p>${text}</p></li>`).join("")}</ol>`;
  const cards = rows => `<div class="trouble-info-grid">${rows.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join("")}</div>`;
  const link = (path, label) => `<a class="trouble-inline-link" data-route href="${routeHref(path)}">${esc(label)} <span aria-hidden="true">→</span></a>`;
  const selectLink = (id, label) => `<button class="trouble-inline-link" type="button" data-trouble-select="${id}">${esc(label)} <span aria-hidden="true">→</span></button>`;
  const panels = [];
  panels.push(panel("index", "症状から確認する", "OPEN SIMをご利用中に、インターネットや音声通話、SMSなどが正常に利用できない場合は、該当する項目をご確認ください。症状に合わせた確認方法をご案内します。", `<aside class="trouble-notice"><strong>まずは通信障害情報をご確認ください</strong><p>複数の機能が同時に利用できない場合や、急に通信できなくなった場合は、端末の設定を変更する前に障害・メンテナンス情報をご確認ください。</p>${selectLink("08", "通信障害・メンテナンス情報を見る")}</aside><div class="trouble-topic-grid">${topicCards}</div><p class="trouble-end-note">端末の再起動、モバイルデータ通信の設定、SIMカードの取り付け状態など、各ページの確認事項をお試しください。改善しない場合は、契約者情報と発生している症状をご用意のうえ、サポート窓口へお問い合わせください。</p><div class="trouble-contact-row">${link("/support/contact/", "サポートへ問い合わせる")}</div>`));
  panels.push(panel("01", "インターネットに接続できない場合", "モバイルデータ通信ができない、Webサイトが開かない、インターネットにつながらない場合は、以下の項目を順番にご確認ください。", `<h3 class="trouble-subtitle">まずご確認ください</h3>${steps(["利用開始・回線切り替えが完了しているか確認してください。新規契約の場合は開通手続き、MNPの場合は回線切り替えが完了していないと通信できません。", "電波状況を確認してください。圏外表示の場合は、場所を移動して改善するかお試しください。", "モバイルデータ通信がONになっているか、機内モードがOFFになっているか確認してください。", "端末を再起動してください。", "APNなどのネットワーク設定が正しく設定されているか確認してください。OSアップデートや端末変更後に設定が必要になる場合があります。", "SIMカードをご利用の場合は、端末の電源を切ってからSIMカードを取り付け直してください。eSIMをご利用の場合は、誤ってeSIMを削除しないでください。"])}<aside class="trouble-notice"><strong>急につながらなくなった場合</strong><ul><li>データ残量や通信制限をご確認ください。</li><li>お支払いに関する案内や利用停止のお知らせが届いていないかご確認ください。</li><li>通信障害・メンテナンス情報をご確認ください。</li></ul><p>屋内、地下、トンネル、山間部や、通信が混み合う時間帯は電波が弱くなることがあります。</p>${link("/support/apn/", "APN設定ガイドを見る")}　${selectLink("08", "障害情報を確認する")}</aside><div class="trouble-contact-row">${link("/support/contact/", "改善しない場合はお問い合わせ")}</div>`));
  panels.push(panel("02", "音声通話ができない場合", "電話を発信できない、着信できない場合は、次の項目をご確認ください。", `${steps(["新規契約の場合は開通手続き、MNPの場合は回線切り替えが完了しているか確認してください。", "電波状況をご確認ください。場所を移動して改善するかお試しください。", "機内モードを一度ONにしてからOFFにし、端末を再起動してください。", "SIMカードをご利用の場合は、端末の電源を切ってからSIMカードを取り付け直してください。", "端末が利用するネットワーク・周波数帯に対応しているか、SIMロックが解除されているかご確認ください。", "音声通話をご利用の場合は、端末のVoLTE設定が有効かご確認ください。設定方法は端末によって異なります。", "お支払いに関する案内や、利用停止のお知らせが届いていないかご確認ください。"])}<aside class="trouble-notice"><strong>特定の場所だけで通話できない場合</strong><p>場所を変えて改善するかお試しください。通信障害・メンテナンス情報もあわせてご確認ください。</p>${link("/features/coverage/", "通信エリア・対応端末を見る")}　${selectLink("08", "障害情報を確認する")}</aside><div class="trouble-contact-row">${link("/support/contact/", "改善しない場合はお問い合わせ")}</div>`));
  panels.push(panel("03", "SMSを送受信できない場合", "SMSが届かない、送信できない、認証コードを受信できない場合は、次の項目をご確認ください。", `${steps([`音声通話が利用できるか確認してください。通話もできない場合は、${selectLink("02", "「音声通話ができない場合」をご確認ください")}。`, "電波状況、機内モード、端末の再起動を確認してください。", "SMSアプリの設定や、受信拒否・ブロック設定をご確認ください。", "特定のサービスからの認証コードだけ受信できない場合は、送信元サービスのSMS利用条件と登録電話番号をご確認ください。", "複数の相手とのSMS送受信ができない場合は、端末や回線の状態をご確認のうえ、サポートへお問い合わせください。"])}<aside class="trouble-notice"><strong>認証コードが届かない場合</strong><p>送信元サービスによって、SMSの送信条件や利用できる電話番号が異なる場合があります。サービス提供元の案内もご確認ください。</p></aside><div class="trouble-contact-row">${link("/support/contact/", "改善しない場合はお問い合わせ")}</div>`));
  panels.push(panel("04", "eSIMの設定ができない場合", "eSIMを追加できない、QRコードを読み取れない場合は、設定前の確認事項とエラー内容をご確認ください。", `<aside class="trouble-warning"><strong>設定済みのeSIMを削除しないでください</strong><p>ご利用中のeSIMを削除すると、通信できなくなる場合があります。サポートから案内があった場合を除き、削除しないでください。</p></aside><h3 class="trouble-subtitle">設定前にご確認ください</h3>${cards([["端末の対応状況", "端末がeSIMに対応しているか、SIMロックが解除されているかご確認ください。"], ["Wi-Fi環境", "安定したインターネット接続がある場所で設定してください。"], ["EID", "お申し込み時に登録したEIDと、設定する端末のEIDが一致しているかご確認ください。"], ["OS", "端末のOSが最新の状態かご確認ください。"]])}<h3 class="trouble-subtitle">症状別の確認</h3><div class="trouble-table-wrap"><table class="trouble-table"><tbody><tr><th>追加できない・コードが無効</th><td>QRコードが正しいか、すでにインストール済みでないか、SIMロックが解除されているか確認してください。</td></tr><tr><th>EIDのエラーが表示される</th><td>申し込み時のEIDと端末に表示されるEIDを照合してください。</td></tr><tr><th>QRコードを読み取っても進まない</th><td>Wi-Fi接続と端末の再起動を確認し、案内に沿って操作してください。</td></tr><tr><th>すでに追加済みの可能性がある</th><td>端末のモバイル通信設定にOPEN SIMの回線が表示されているか確認してください。何度も読み取りを繰り返さないでください。</td></tr></tbody></table></div><aside class="trouble-notice"><p>解決しない場合やeSIMを誤って削除した場合は、設定を何度もやり直さず、EIDと申し込み状況をご用意のうえサポートへご相談ください。</p>${link("/plans/esim/", "eSIMガイドを見る")}　${link("/support/contact/", "サポートへ問い合わせる")}</aside>`));
  panels.push(panel("05", "利用が一時停止された場合", "OPEN SIMから利用停止やお支払いに関する案内を受け取った場合は、メールまたはマイページの案内に沿ってご確認ください。", `${steps(["登録したメールアドレスに届いた案内をご確認ください。", "マイページでお支払い状況や未払いがないか確認してください。", "登録しているお支払い方法が現在も利用できる状態か確認してください。", "画面に表示される案内に従い、お支払い・再試行・お支払い方法の変更など必要な手続きを行ってください。", "利用再開に関する案内が届いた場合は、その内容をご確認ください。"])}<aside class="trouble-notice"><strong>お支払い方法について確認する項目</strong><ul><li>登録情報に誤りがなく、現在も有効か</li><li>カード会社・金融機関側の利用制限や保留がないか</li><li>口座残高や口座の利用状態に問題がないか</li><li>お支払いがOPEN SIM側で確認されているか</li></ul><p>利用再開までに時間がかかる場合があります。再開時期は個別の案内をご確認ください。</p>${link("/plans/payment/", "お支払い方法を見る")}　${link("/mypage/", "マイページへ")}</aside><div class="trouble-contact-row">${link("/support/contact/", "解決しない場合はお問い合わせ")}</div>`));
  panels.push(panel("06", "SIMカード・端末を紛失した場合", "SIMカードやスマートフォンを紛失した、または盗難に遭った場合は、第三者による不正利用を防ぐため、できるだけ早くOPEN SIMサポートへご連絡ください。", `<aside class="trouble-warning"><strong>紛失・盗難に気づいた場合</strong><p>通常のトラブル確認より先に、利用停止についてサポートへご相談ください。</p></aside><h3 class="trouble-subtitle">お手続きの流れ</h3>${steps(["別のスマートフォンまたはパソコンからサポートへご連絡ください。", "本人確認のうえ、利用停止に必要な案内をご確認ください。", "端末やSIMが見つかった場合は、利用再開の手順をお問い合わせください。", "見つからない場合は、SIM・eSIMの再発行についてご相談ください。"])}<aside class="trouble-notice"><strong>お問い合わせ時にご用意いただく情報</strong><ul><li>契約者名</li><li>対象の電話番号（わかる場合）</li><li>登録住所・連絡先</li><li>紛失に気づいた時期や状況</li></ul><p>利用停止中の月額料金・オプション料金、再発行の可否・手数料・所要期間は、契約内容によって異なります。お手続き前にサポートへご確認ください。</p></aside><div class="trouble-contact-row">${link("/support/contact/", "サポートへ連絡する")}</div>`));
  panels.push(panel("07", "災害・緊急時のご案内", "災害や通信障害が発生した場合に備え、緊急通報や緊急速報の設定、家族との連絡手段をご確認ください。", `<div class="trouble-info-grid"><article><h3>緊急通報について</h3><p>緊急時は、利用可能な電話端末から警察・消防・救急などへ通報してください。110・119・118への発信や位置情報通知の条件は、通信事業者や端末によって異なります。</p></article><article><h3>緊急速報の設定</h3><p>iPhoneは通知・緊急速報の設定、Androidは安全・緊急情報や緊急速報の設定をご確認ください。設定項目の名称は端末によって異なる場合があります。</p></article></div><aside class="trouble-notice"><strong>緊急速報の受信について</strong><p>受信可否は端末の対応状況、設定、通信状態などによって異なります。詳しくは端末メーカーの案内をご確認ください。</p></aside><h3 class="trouble-subtitle">日頃からできる備え</h3>${cards([["通知設定を確認", "緊急速報を受信できる設定になっているか確認してください。"], ["連絡手段を共有", "ご家族と複数の連絡方法や集合場所を決めておきましょう。"], ["充電を備える", "スマートフォンやモバイルバッテリーを充電しておきましょう。"], ["公式情報を確認", "通信障害時はOPEN SIMや公的機関からのお知らせをご確認ください。"]])}<aside class="trouble-notice">${selectLink("08", "通信障害・メンテナンス情報を見る")}</aside>`));
  panels.push(panel("08", "通信障害・メンテナンス情報", "広い範囲でインターネット、音声通話、SMSなどが利用できない場合、ネットワークやシステムの障害が発生している可能性があります。", `<aside class="trouble-status"><span>INFORMATION</span><strong>障害・メンテナンスの最新情報は、OPEN SIMからのお知らせをご確認ください。</strong><p>情報が掲載されていない場合も、端末の再起動、モバイルデータ通信、APN設定、SIMカード・eSIMの状態をご確認ください。</p></aside><h3 class="trouble-subtitle">お知らせで確認できる情報</h3>${cards([["発生日時", "障害・メンテナンスの発生日時"], ["対象サービス", "影響が確認されているサービス"], ["影響範囲", "対象となる地域やご利用条件"], ["対応状況", "発生中・調査中・復旧作業中・復旧済みなど"], ["更新日時", "お知らせの最終更新日時"], ["ご利用者様へのお願い", "必要な確認や復旧後の操作"]])}<aside class="trouble-notice"><strong>ネットワーク事業者のお知らせ</strong><p>ネットワークに関する情報は、通信事業者のお知らせもご確認ください。</p><a class="trouble-inline-link" href="https://www.docomo.ne.jp/info/network/" target="_blank" rel="noopener noreferrer">ネットワークの障害情報を見る <span aria-hidden="true">↗</span></a></aside><div class="trouble-contact-row">${selectLink("index", "トラブルシュート一覧へ戻る")}　${link("/support/contact/", "改善しない場合はお問い合わせ")}</div>`));
  panels.push(panel("09", "JAPANローミングについて", "JAPANローミング™は、大規模災害などの非常時に通信を確保するための仕組みです。", `<p class="trouble-body-copy">JAPANローミング™は、一般社団法人電気通信事業者協会（TCA）の商標です。利用できる機能や対象となる端末・契約は、災害の状況や参加事業者の判断、各サービスの対応状況によって異なります。</p><h3 class="trouble-subtitle">提供方式の例</h3><div class="trouble-table-wrap"><table class="trouble-table"><thead><tr><th>方式</th><th>利用できる機能の例</th></tr></thead><tbody><tr><th>緊急通報のみ方式</th><td>緊急通報（110・119・118）</td></tr><tr><th>フルローミング方式</th><td>緊急通報、音声通話、SMS、データ通信</td></tr></tbody></table></div><aside class="trouble-warning"><strong>OPEN SIMでのご利用について</strong><p>利用できる機能や対象条件はサービスの対応状況によって異なります。OPEN SIMでの提供内容、対応端末、利用手順は、最新のお知らせやご案内でご確認ください。利用できることを一律に保証するものではありません。</p></aside><h3 class="trouble-subtitle">ご利用時の注意</h3><ul class="trouble-bullet-list"><li>利用できる機能は方式、端末、契約内容によって異なります。</li><li>非常時の通信を目的とした仕組みで、通常時の通信サービスとは条件が異なります。</li><li>OPEN SIMでの対応状況や手続きについては、最新の案内をご確認ください。</li></ul><aside class="trouble-notice">${selectLink("07", "災害・緊急時のご案内を見る")}</aside>`));
  return `<article class="troubleshooting-page"><header class="trouble-hero"><div class="trouble-geometry trouble-geometry-one" aria-hidden="true"></div><div class="trouble-geometry trouble-geometry-two" aria-hidden="true"></div><span class="trouble-eyebrow">OPEN SIM / SUPPORT</span><h1>トラブルシュート</h1><p>通信やSIMのことでお困りの際は、症状に合わせて確認方法をご覧ください。</p></header><main class="trouble-main"><div class="trouble-tabs-wrap"><div class="trouble-tabs" role="tablist" aria-label="トラブルシュートの項目">${tabMarkup}</div></div><div class="trouble-panels">${panels.join("")}</div></main></article>`;
}

function initTroubleshootingTabs() {
  const root = document.querySelector(".troubleshooting-page");
  if (!root) return;
  const activate = id => {
    const tab = root.querySelector(`[data-trouble-tab="${id}"]`);
    const panel = root.querySelector(`[data-trouble-panel="${id}"]`);
    if (!tab || !panel) return;
    root.querySelectorAll("[data-trouble-tab]").forEach(item => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
    root.querySelectorAll("[data-trouble-panel]").forEach(item => { item.hidden = item !== panel; });
    tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  };
  root.querySelectorAll("[data-trouble-tab]").forEach(tab => tab.addEventListener("click", () => activate(tab.dataset.troubleTab)));
  root.querySelectorAll("[data-trouble-select]").forEach(button => button.addEventListener("click", () => activate(button.dataset.troubleSelect)));
  root.querySelectorAll("[data-trouble-tab]").forEach(tab => tab.addEventListener("keydown", event => {
    const tabs = [...root.querySelectorAll("[data-trouble-tab]")];
    const index = tabs.indexOf(tab);
    const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index - 1 + tabs.length) % tabs.length : -1;
    if (next >= 0) { event.preventDefault(); tabs[next].focus(); activate(tabs[next].dataset.troubleTab); }
  }));
}

function apnGuidePage() {
  const iphoneAuto = [
    ["SIMカード／eSIMを設定する", "OPEN SIMの案内に従ってSIMカードを挿入、またはeSIMを設定します。"],
    ["モバイルデータ通信を確認する", "Wi-Fiをオフにし、モバイルデータ通信でインターネットに接続できるか確認します。"],
    ["接続できない場合", "OPEN SIMの案内に従い、iOSのアップデートやキャリア設定の更新が必要か確認します。"]
  ].map(function(step, index) {
    return `<li><span>0${index + 1}</span><div><h4>${esc(step[0])}</h4><p>${esc(step[1])}</p></div></li>`;
  }).join("");
  const iphoneProfile = [
    ["プロファイルをダウンロードする", "OPEN SIMが指定するiOS用プロファイルのダウンロードリンクを開きます。"],
    ["設定画面を開く", "iPhoneの「設定」を開き、「ダウンロード済みのプロファイル」などの表示を選択します。"],
    ["プロファイルをインストールする", "画面の案内に従ってインストールし、完了したことを確認します。"],
    ["通信状態を確認する", "Wi-Fiをオフにして、モバイルデータ通信でインターネットに接続できるか確認します。"]
  ].map(function(step, index) {
    return `<li><span>0${index + 1}</span><div><h4>${esc(step[0])}</h4><p>${esc(step[1])}</p></div></li>`;
  }).join("");
  const androidSteps = [
    ["「設定」を開く", "端末のホーム画面から「設定」を開きます。", "画像1：ホーム画面の「設定」"],
    ["「接続」を開く", "設定画面で「接続」をタップします。", "画像2：「接続」メニュー"],
    ["「モバイルネットワーク」を開く", "「モバイルネットワーク」をタップします。", "画像3：「モバイルネットワーク」"],
    ["「APN」を開く", "モバイルネットワーク画面で「APN」をタップします。", "画像4：「APN」メニュー"],
    ["「追加」をタップする", "APN一覧画面で「追加」をタップします。", "画像5：「追加」"],
    ["APN情報を入力する", "「アクセスポイントを編集」画面で、OPEN SIM指定の「名前」「APN」などを入力します。指定のない項目は変更しないでください。", "画像6：APN編集画面"],
    ["メニューから「保存」を選ぶ", "入力内容を確認し、画面右上のメニューを開いて「保存」をタップします。", "画像7：「保存」メニュー"],
    ["作成したAPNを選択する", "APN一覧に戻り、作成したOPEN SIMのAPNを選択します。", "画像8：APN一覧"],
    ["通信状態を確認する", "Wi-Fiをオフにし、モバイルデータ通信でインターネットに接続できるか確認します。", "画像9：作成したAPNの選択状態"]
  ].map(function(step, index) {
    const imageNumber = String(index + 1).padStart(2, "0");
    return `<article class="apn-android-step"><div class="apn-android-step-copy"><span>STEP ${imageNumber}</span><h3>${esc(step[0])}</h3><p>${esc(step[1])}</p><small>${esc(step[2])}</small></div><figure><img src="assets/apn-android-${imageNumber}.png" alt="${esc(step[2])}" loading="lazy"></figure></article>`;
  }).join("");
  const checks = [
    ["回線の開通", "MNPでお乗り換えの場合は、OPEN SIMへの回線切替が完了していることをご確認ください。"],
    ["SIMカード／eSIM", "SIMカードが正しく挿入されていること、またはeSIMプロファイルが端末に設定され、有効になっていることをご確認ください。"],
    ["端末の対応状況", "ご利用端末がOPEN SIMの対応条件を満たしていることをご確認ください。"],
    ["Wi-Fi環境", "設定情報や構成プロファイルをダウンロードする場合に備え、Wi-Fiに接続できる環境をご用意ください。"],
    ["APN設定情報", "手動設定が必要な場合は、OPEN SIM指定のAPN情報をご確認ください。"]
  ].map(function(item, index) {
    return `<article class="apn-check-card"><span>0${index + 1}</span><div><h3>${esc(item[0])}</h3><p>${esc(item[1])}</p></div></article>`;
  }).join("");
  const connectionSteps = [
    ["Wi-Fiをオフにする", "Wi-Fi接続を切り、モバイルデータ通信で確認します。"],
    ["モバイルデータ通信をオンにする", "端末のモバイルデータ通信が有効になっていることを確認します。"],
    ["Webページを開く", "ブラウザでWebページを開き、インターネットに接続できるか確認します。"]
  ].map(function(item, index) {
    return `<article><span>0${index + 1}</span><h3>${esc(item[0])}</h3><p>${esc(item[1])}</p></article>`;
  }).join("");
  const troubleshooting = [
    ["すでにインターネットを利用できる", "モバイルデータ通信で接続できている場合、APN設定を追加で行う必要はありません。"],
    ["MNPの回線切替が完了していない", "MNPでお乗り換えの場合は、OPEN SIMへの回線切替が完了していることをご確認ください。"],
    ["SIMの設定状態を確認する", "SIMカードが正しく挿入されているか、eSIMプロファイルが設定され有効になっているかをご確認ください。"],
    ["APN構成プロファイルが残っている", "以前利用していた通信会社のAPN構成プロファイルが接続に影響する場合があります。削除が必要かどうかは、OPEN SIMの案内を確認してから操作してください。"],
    ["設定画面の表示が異なる", "端末に表示されるメニューや操作方法は、機種・OSのバージョンによって異なる場合があります。Androidの掲載画像は操作例です。"]
  ].map(function(item) {
    return `<article class="apn-trouble-card"><h3>${esc(item[0])}</h3><p>${esc(item[1])}</p></article>`;
  }).join("");
  const faqItems = [
    ["APN設定とは何ですか？", "APN設定とは、スマートフォンが携帯電話回線を通じてインターネットに接続するための接続先情報を設定することです。"],
    ["APN設定は必ず手動で行う必要がありますか？", "SIMカードの挿入時やeSIMの設定完了時に、端末側でAPNが自動設定される場合があります。すでにモバイルデータ通信でインターネットを利用できている場合、手動設定は不要です。"],
    ["iPhoneでAPN構成プロファイルが必要ですか？", "端末や通信事業者の設定によって異なります。OPEN SIMからAPN構成プロファイルが案内されている場合は、その案内に従ってください。"],
    ["eSIM設定用プロファイルとAPN構成プロファイルは同じものですか？", "別のものです。eSIMの設定用プロファイルとAPN構成プロファイルを混同しないようご注意ください。"],
    ["Androidの設定画面が画像と違う場合はどうすればよいですか？", "端末やOSのバージョンによって、画面の名称や操作順が異なる場合があります。掲載画像は操作例です。"],
    ["APN設定後もインターネットに接続できない場合は？", "回線の開通状況、SIMカードの挿入またはeSIMの設定状態、モバイルデータ通信の設定をご確認ください。解決しない場合はお問い合わせください。"]
  ].map(function(item, index) {
    return `<details class="apn-faq-item"${index === 0 ? " open" : ""}><summary><span>Q</span><strong>${esc(item[0])}</strong><i aria-hidden="true"></i></summary><div><b>A</b><p>${esc(item[1])}</p></div></details>`;
  }).join("");
  return `<article class="apn-guide-page"><header class="apn-guide-hero"><div class="container apn-guide-hero-inner"><span class="apn-guide-eyebrow">SUPPORT / APN SETUP</span><h1>APN設定ガイド</h1><h2>OPEN SIMのAPN設定方法</h2><p>SIMカードまたはeSIMの設定後、インターネットに接続できない場合は、APN設定をご確認ください。お使いの端末に合わせて、設定方法を順番にご案内します。</p><div class="apn-guide-hero-actions"><a data-section-link href="#apn-iphone">iPhoneの設定方法を見る</a><a data-section-link href="#apn-android">Androidの設定方法を見る</a></div></div><i class="apn-guide-geometry apn-guide-geometry-a" aria-hidden="true"></i><i class="apn-guide-geometry apn-guide-geometry-b" aria-hidden="true"></i></header><div class="container apn-guide-content"><section class="apn-about-section"><div class="apn-guide-heading"><span class="apn-guide-eyebrow">ABOUT APN</span><h2>APN設定とは</h2></div><div class="apn-about-copy"><p>APN（Access Point Name）設定とは、スマートフォンが携帯電話回線を通じてインターネットに接続するための接続先情報を設定することです。</p><p>SIMカードを挿入したときやeSIMの設定を完了したときに、端末側でAPNが自動設定される場合があります。自動で接続できている場合は、手動で設定する必要はありません。</p><p>端末や設定状況によっては手動でAPN情報を登録する必要があります。モバイルデータ通信が利用できない場合は、以下の手順をご確認ください。</p><aside><strong>まずはご確認ください</strong><p>すでにモバイルデータ通信でインターネットを利用できている場合、APN設定を追加で行う必要はありません。端末に表示されるメニューや操作方法は、機種・OSのバージョンによって異なる場合があります。</p></aside></div></section><section class="apn-before-section"><div class="apn-guide-heading"><span class="apn-guide-eyebrow">BEFORE SETUP</span><h2>APN設定を始める前に</h2><p>設定を始める前に、次の項目をご確認ください。</p></div><div class="apn-check-grid">${checks}</div><aside class="apn-iphone-note"><strong>iPhoneをご利用の場合</strong><p>以前利用していた通信会社のAPN構成プロファイルが残っていると、接続に影響する場合があります。削除が必要かどうかは、OPEN SIMの案内を確認してから操作してください。</p></aside></section><section class="apn-iphone-section" id="apn-iphone"><div class="apn-guide-heading"><span class="apn-guide-eyebrow">IPHONE</span><h2>iPhoneでの設定方法</h2><p>iPhoneでは、端末や通信事業者の設定によってAPNが自動で設定される場合と、APN構成プロファイルのインストールが必要な場合があります。まずはSIMカードまたはeSIMの設定と回線の開通が完了していることをご確認ください。</p></div><div class="apn-iphone-method"><div class="apn-method-label"><span>METHOD 01</span><h3>APNが自動設定される場合</h3></div><ol>${iphoneAuto}</ol></div><details class="apn-profile-details"><summary><span>METHOD 02</span><strong>APN構成プロファイルが必要な場合</strong><i aria-hidden="true"></i></summary><div class="apn-profile-content"><p>OPEN SIMからAPN構成プロファイルが案内されている場合は、Wi-Fiに接続した状態で、案内された専用リンクからプロファイルをダウンロードしてください。</p><ol>${iphoneProfile}</ol><aside><strong>プロファイルの種類について</strong><p>eSIMの設定用プロファイルとAPN構成プロファイルは別のものです。</p></aside></div></details></section><section class="apn-android-section" id="apn-android"><div class="apn-guide-heading"><span class="apn-guide-eyebrow">ANDROID</span><h2>Androidでの設定方法</h2><p>Android端末では、OPEN SIMが指定するAPN情報を登録し、作成したAPNを選択します。端末やOSのバージョンによって、画面の名称や操作順が異なる場合があります。以下はAndroid操作画像（1〜9）に沿った手順です。</p></div><div class="apn-android-steps">${androidSteps}</div><aside class="apn-apn-info"><span class="apn-guide-eyebrow">APN INFORMATION</span><h3>APN情報を入力する</h3><p>手動設定が必要な場合は、OPEN SIM指定の「名前」「APN」などを入力してください。指定のない項目は変更しないでください。</p></aside></section><section class="apn-connect-section"><div class="apn-guide-heading"><span class="apn-guide-eyebrow">CONNECTION CHECK</span><h2>設定後の接続確認</h2><p>APN設定後、次の手順でモバイルデータ通信を確認してください。</p></div><div class="apn-connect-grid">${connectionSteps}</div></section><section class="apn-troubleshoot-section"><div class="apn-guide-heading"><span class="apn-guide-eyebrow">TROUBLESHOOTING</span><h2>接続できない場合の確認事項</h2></div><div class="apn-trouble-grid">${troubleshooting}</div></section><section class="apn-faq-section"><div class="apn-guide-heading"><span class="apn-guide-eyebrow">FAQ</span><h2>APN設定に関するよくあるご質問</h2></div><div class="apn-faq-list">${faqItems}</div></section><section class="apn-guide-cta"><span class="apn-guide-eyebrow">NEED HELP?</span><h2>設定についてお困りの場合</h2><p>対応端末や通信エリアについて確認するか、サポートへお問い合わせください。</p><div><a data-route href="${routeHref("/features/coverage/")}">対応端末・通信エリアを見る <b aria-hidden="true">→</b></a><a data-route href="${routeHref("/support/contact/")}">お問い合わせはこちら <b aria-hidden="true">→</b></a></div></section></div></article>`;
}

function initContactForm() {
  const button = document.querySelector("[data-contact-submit]");
  if (!button) return;
  button.addEventListener("click", () => {
    const status = document.querySelector("[data-contact-submit-status]");
    status.hidden = false;
    status.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function contactPage() {
  const faqGroups = window.OPEN_SIM_FAQ_DATA || [];
  const faqHref = routeHref("/support/faq/");
  const contactCategory = (title, description, number) => `<a class="contact-category-card" data-route href="${faqHref}?category=faq-category-${String(number).padStart(2,"0")}"><span>${String(number).padStart(2,"0")}</span><strong>${esc(title)}</strong><small>${esc(description)}</small><b aria-hidden="true">→</b></a>`;
  const group = (id, color, eyebrow, title, lead, categories, extras = "") => `<section class="contact-stage contact-stage-${color}" id="contact-stage-${id}"><div class="contact-stage-inner"><header class="contact-stage-heading"><span class="contact-stage-check" aria-hidden="true">✓</span><span class="contact-eyebrow">${eyebrow}</span><h2>${title}</h2><p>${lead}</p></header><div class="contact-category-grid">${categories.map(([name, description, index]) => contactCategory(name, description, String(index).padStart(2,"0"))).join("")}</div>${extras}<aside class="contact-stage-cta"><div><strong>${id === "before" ? "お申し込みについて相談したい方" : id === "pending" ? "お申し込み後のお困りごとについて" : "ご利用中のお困りごとについて"}</strong><p>${id === "before" ? "お申し込み条件や必要書類など、ご不明な点がございましたらお問い合わせください。" : id === "pending" ? "お申し込み内容や本人確認、SIMカードのお届けなどについてご不明な点がございましたらお問い合わせください。" : "料金・お支払い・通信設定・各種お手続きなど、ご不明な点がございましたらお問い合わせください。"}</p></div><a href="#contact-desk" data-section-link>お問い合わせ窓口を見る <b aria-hidden="true">↓</b></a></aside></div></section>`;
  const beforeCategories = [
    ["OPEN SIMについて", "サービス内容・通信回線・利用条件", 1], ["料金プランについて", "プラン・月額料金・初期費用・データ通信", 2],
    ["お申し込みについて", "お申し込み方法・必要なもの", 4], ["本人確認・審査について", "本人確認書類・審査・契約条件", 5],
    ["お支払いについて", "利用できるお支払い方法", 3], ["MNP・電話番号について", "電話番号の引き継ぎ・回線切り替え", 10],
    ["SIM・eSIMについて", "SIMの種類・受け取り・利用開始", 7], ["対応端末・通信エリアについて", "端末の対応状況・通信エリア", 8]
  ];
  const pendingCategories = [
    ["お申し込み状況の確認", "受付状況・申込完了の確認", 11], ["本人確認・審査について", "本人確認・審査・追加確認", 5],
    ["お申し込み内容の変更", "申込内容の確認・変更・キャンセル", 11], ["SIMのお届けについて", "SIMカードのお受け取り", 7],
    ["eSIMの設定について", "eSIMの発行・設定", 7], ["ご利用開始・開通について", "開通手続き・利用開始日", 7],
    ["MNP・回線切替について", "電話番号の切り替え", 10], ["その他のお問い合わせ", "お申し込み後の各種確認", 11]
  ];
  const currentCategories = [
    ["料金・ご請求について", "月額料金・請求内容・追加料金", 2], ["お支払いについて", "支払い方法・お支払い状況", 3],
    ["プラン変更について", "プラン・データ容量の変更", 9], ["SIM・eSIMの設定について", "APN設定・SIM認識・eSIM", 8],
    ["通信・インターネットについて", "接続できない・通信エリア", 8], ["通話・SMSについて", "音声通話・SMSの利用", 8],
    ["登録情報の変更について", "登録情報・各種お手続き", 4], ["解約・MNP転出について", "解約・電話番号の転出", 10]
  ];
  const pendingFlow = `<div class="contact-flow-box"><h3>お申し込み後の基本的な流れ</h3><ol>${["お申し込み完了", "本人確認・契約審査", "審査結果のご案内", "SIMカードのお受け取り／eSIMの発行", "開通・初期設定", "ご利用開始"].map((step,i)=>`<li><span>0${i+1}</span><strong>${step}</strong></li>`).join("")}</ol><p>※お申し込み内容やSIMの種類によって、手続きの流れが異なる場合があります。</p><div class="contact-start-notes"><p><strong>SIMカード：</strong>SIMカードを受け取った後、マイページから開通手続きを行います。開通完了日が利用開始日です。</p><p><strong>eSIM：</strong>eSIMの発行完了日が利用開始日です。</p></div></div>`;
  const currentShortcuts = `<div class="contact-shortcut-grid"><a data-route href="${routeHref("/support/troubleshooting/")}"><span>通信トラブル</span><strong>通信できない・インターネットにつながらない方</strong><small>APN設定、SIMカードの認識、モバイルデータ通信などをご確認ください。</small><b>通信トラブルの解決方法を見る　→</b></a><a data-route href="${routeHref("/plans/cancel-portout/")}"><span>解約・MNP</span><strong>解約・他社へのお乗り換えをご希望の方</strong><small>電話番号を引き継ぐ場合は、通常解約ではなくMNP転出のお手続きが必要です。</small><b>解約・MNPについて確認する　→</b></a></div>`;
  const faqLinks = entries => entries;
  const faqSectionGroups = [
    group("before", "blue", "BEFORE APPLYING", "お申し込みをご検討中のお客さま", "OPEN SIMのお申し込みを検討されている方は、こちらをご確認ください。", faqLinks(beforeCategories), `<div class="contact-example-faq"><h3>よくあるご質問</h3><div><a data-route href="${faqHref}">申し込むには何が必要ですか？ <span>›</span></a><a data-route href="${faqHref}">オンラインで申し込めますか？ <span>›</span></a><a data-route href="${faqHref}">店舗でも申し込めますか？ <span>›</span></a><a data-route href="${faqHref}">申し込めば必ず契約できますか？ <span>›</span></a><a data-route href="${faqHref}">他社で申し込みができなかった場合でも、申し込めますか？ <span>›</span></a><a data-route href="${faqHref}">申し込みには本人確認が必要ですか？ <span>›</span></a><a data-route href="${faqHref}">申し込み前に契約できるか確認できますか？ <span>›</span></a><a data-route href="${faqHref}">クレジットカードがなくても申し込めますか？ <span>›</span></a><a data-route href="${faqHref}">どのような支払い方法がありますか？ <span>›</span></a><a data-route href="${faqHref}">口座振替以外の支払い方法はありますか？ <span>›</span></a></div><a class="contact-all-faq" data-route href="${faqHref}">よくあるご質問をすべて見る　→</a></div>`),
    group("pending", "lavender", "AFTER APPLYING", "お申し込み済み・ご利用開始前のお客さま", "お申し込み後の確認や、SIMカード・eSIMの設定についてはこちらをご確認ください。", faqLinks(pendingCategories), pendingFlow + `<div class="contact-example-faq"><h3>よくあるご質問</h3><div>${["申し込みが完了したか確認できますか？", "申し込み後の審査にはどのくらい時間がかかりますか？", "本人確認書類に不備があった場合はどうなりますか？", "申し込み内容を変更できますか？", "申し込みをキャンセルできますか？", "SIMカードはいつ届きますか？", "eSIMはいつから利用できますか？", "SIMカードを受け取った後、すぐに利用できますか？", "いつから月額料金が発生しますか？"].map(q=>`<a data-route href="${faqHref}">${q} <span>›</span></a>`).join("")}</div><a class="contact-all-faq" data-route href="${faqHref}">よくあるご質問をすべて見る　→</a></div>`),
    group("current", "pink", "CURRENT USERS", "ご利用中のお客さま", "OPEN SIMをご利用中の方は、各種設定や料金、お支払い、お手続きについてこちらをご確認ください。", faqLinks(currentCategories), currentShortcuts + `<div class="contact-example-faq"><h3>よくあるご質問</h3><p>料金・設定・通信・各種お手続きに関する回答を、質問カテゴリからお探しいただけます。</p><a class="contact-all-faq" data-route href="${faqHref}">よくあるご質問をすべて見る　→</a></div>`)
  ].join("");
  const stateLinks = [["before", "01", "お申し込みをご検討中のお客さま", "料金プラン・お申し込み条件・本人確認・お支払い方法などについて"], ["pending", "02", "お申し込み済み・ご利用開始前のお客さま", "お申し込み状況・本人確認・審査・SIMのお届け・開通手続きなどについて"], ["current", "03", "ご利用中のお客さま", "料金・お支払い・各種設定・プラン変更・通信トラブル・解約などについて"]].map(([id,num,title,desc])=>`<a class="contact-state-card" data-section-link href="#contact-stage-${id}"><span>${num}</span><strong>${title}</strong><small>${desc}</small><b aria-hidden="true">↓</b></a>`).join("");
  return `<article class="contact-page"><header class="contact-hero"><i class="contact-geometry contact-geometry-a" aria-hidden="true"></i><i class="contact-geometry contact-geometry-b" aria-hidden="true"></i><span class="contact-eyebrow">OPEN SIM / SUPPORT</span><h1>お問い合わせ・サポート</h1><p>お困りの内容に合わせて、該当する項目をお選びください。</p><p>お申し込み前のご相談から、ご利用中のお手続き・トラブルまで、内容に合わせたご案内をご用意しています。</p></header><section class="contact-state-section"><div class="contact-state-inner"><header class="contact-section-heading"><span class="contact-eyebrow">HOW CAN WE HELP?</span><h2>どのようなことでお困りですか？</h2></header><div class="contact-state-grid">${stateLinks}</div></div></section>${faqSectionGroups}<section class="contact-desk" id="contact-desk"><div class="contact-desk-inner"><span class="contact-eyebrow">CONTACT DESK</span><h2>お問い合わせ窓口</h2><p>FAQや各種ご案内をご確認いただいても解決しない場合は、以下の窓口よりお問い合わせください。</p><div class="contact-channel-grid"><article><span class="contact-desk-icon" aria-hidden="true">✉</span><div><h3>WEBフォームでお問い合わせ</h3><p>お問い合わせ内容を入力して送信してください。</p><a class="contact-form-button" data-section-link href="#contact-form">WEBフォームでお問い合わせ <b aria-hidden="true">↓</b></a></div></article><article><span class="contact-desk-icon" aria-hidden="true">☎</span><div><h3>お電話で問い合わせる</h3><p class="contact-phone-number">電話：<a href="tel:0363802670">03-6380-2670</a></p><p>受付時間：10:00～17:00</p><p class="contact-phone-note">10:00～11:00、12:00～14:00、16:00～17:00のお電話は大変混み合っております。<br>上記の時間帯はチャットでのお問い合わせをおすすめいたします。</p></div></article><article><span class="contact-desk-icon" aria-hidden="true">✉</span><div><h3>メールで問い合わせる</h3><p class="contact-email-address"><a href="mailto:support@opensim.co.jp">support@opensim.co.jp</a></p><p>営業時間：10:00～18:30（日本時間）</p><p class="contact-phone-note">※年末年始休みを除く</p></div></article></div><section class="contact-form" id="contact-form"><header><span class="contact-eyebrow">WEB INQUIRY</span><h3>お問い合わせフォーム</h3></header><div class="contact-form-field"><label><b>必須</b> 氏名 <small>漢字</small></label><div class="contact-form-row"><input type="text" autocomplete="family-name" placeholder="姓" aria-label="氏名（姓）"><input type="text" autocomplete="given-name" placeholder="名" aria-label="氏名（名）"></div><p>髙や﨑などの異字体・ローマ数字などは名前及び住所の入力にご利用できません。<br>ご利用できない文字が含まれる場合は恐れ入りますが、新字体・カタカナ又は数字などにて入力ください。<br>※漢字が環境依存文字の場合は常用漢字をご入力ください。</p></div><div class="contact-form-field"><label><b>必須</b> 氏名 <small>ひらがな</small></label><div class="contact-form-row"><input type="text" placeholder="せい" aria-label="氏名（せい）"><input type="text" placeholder="めい" aria-label="氏名（めい）"></div></div><div class="contact-form-field"><label><b>必須</b> 生年月日</label><div class="contact-form-row contact-form-date"><select aria-label="生年月日（年）"><option>昭和55年 / 1980年</option></select><select aria-label="生年月日（月）"><option>月</option>${Array.from({length:12},(_,i)=>`<option>${i+1}月</option>`).join("")}</select><select aria-label="生年月日（日）"><option>日</option>${Array.from({length:31},(_,i)=>`<option>${i+1}日</option>`).join("")}</select></div></div><div class="contact-form-field"><label>連絡先電話番号 <small>半角数字</small></label><div class="contact-form-row contact-form-phone"><input type="tel" placeholder="090" aria-label="電話番号（先頭）"><input type="tel" placeholder="1234" aria-label="電話番号（中間）"><input type="tel" placeholder="5678" aria-label="電話番号（末尾）"></div></div><div class="contact-form-field"><label><b>必須</b> メールアドレス</label><input type="email" placeholder="email@example.com" autocomplete="email"></div><div class="contact-form-field"><label><b>必須</b> メールアドレス（確認用）</label><input type="email" placeholder="email@example.com"></div><div class="contact-form-field"><label><b>必須</b> お問い合わせ内容</label><textarea rows="6"></textarea></div><div class="contact-form-field contact-consent"><label><b>必須</b> 利用規約／重要事項説明／個人情報の取り扱い</label><a data-route href="${routeHref("/legal/terms/")}">重要事項説明書及び利用規約（PDF）</a><p>上記内容をお読みの上、チェックを入れてください。</p><label class="contact-consent-check"><input type="checkbox"><strong>上記内容に同意する</strong></label><div class="contact-submit-wrap"><button type="button" class="contact-submit-button" data-contact-submit>送信</button><p class="contact-submit-status" data-contact-submit-status aria-live="polite" hidden>送信機能は現在準備中です。このフォームからお問い合わせ内容は送信されません。</p></div></div></section><small>受付時間内にお問い合わせください。</small></div></section></article>`;
}

function initPartnersForm() {
  const form = document.querySelector("[data-partner-form]");
  if (!form) return;
  form.addEventListener("submit", event => { event.preventDefault(); const status = form.querySelector("[data-partner-status]"); status.hidden = false; status.scrollIntoView({behavior: "smooth", block: "center"}); });
}

function partnersPage() {
  const reasons = [
    ["REASON 01", "販売しやすい通信サービス", "お客様のニーズに合わせた通信サービスをご提案。", "SIMカード・eSIMに対応したOPEN SIMを、お客様の利用状況やご希望に合わせてご紹介いただけます。"],
    ["REASON 02", "お申し込みをサポートしやすい仕組み", "わかりやすいお申し込みフロー。", "オンラインでのお申し込みに加え、提携店舗ではお客様のお申し込み手続きをサポートすることも可能です。本人確認・契約審査は所定の手続きに沿って行われます。"],
    ["REASON 03", "継続報酬と販売インセンティブ", "販売後も、継続的な収益につながる仕組み。", "対象となるお客様の月額利用料金に応じた継続報酬に加え、販売実績に応じたインセンティブをご用意しています。"]
  ];
  const partnerFaq = [
    ["個人事業主でも販売パートナーになれますか？", "はい。法人・店舗に加え、個人事業主の方もご応募いただけます。所定の審査および契約条件をご確認いただきます。"],
    ["既存の店舗でも販売できますか？", "はい。既存店舗の顧客ネットワークや販売チャネルを活用したご提案が可能です。"],
    ["店舗でお客様のお申し込みをサポートできますか？", "はい。提携内容および所定の手続きの範囲内で、店頭でのお申し込みサポートが可能です。"],
    ["報酬はどのように計算されますか？", "対象となるお客様の月額利用料金に所定の報酬率を適用して継続報酬を算出します。また、販売実績に応じたインセンティブ制度があります。"],
    ["パートナーコードとは何ですか？", "パートナー様ごとに発行される専用コードです。お客様のお申し込み時に入力いただくことで、紹介元を識別します。"],
    ["お客様の契約審査は誰が行いますか？", "お客様ご本人による本人確認と、OPEN SIM所定の契約審査を行います。パートナー様が契約成立を保証することはできません。"],
    ["販売開始までに何が必要ですか？", "パートナー審査・契約の完了後、専用パートナーコードの発行や必要な案内を受けて販売を開始します。"]
  ];
  const cards = (items, className = "partner-card-grid") => `<div class="${className}">${items.map(item=>`<article><span>${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p>${item[3]?`<p>${item[3]}</p>`:""}</article>`).join("")}</div>`;
  const qa = partnerFaq.map(([question, answer], i) => `<details class="partner-faq-item"><summary><span>Q</span><strong>${esc(question)}</strong><b aria-hidden="true">＋</b></summary><div><span>A</span><p>${esc(answer)}</p></div></details>`).join("");
  const discomforts = [["店舗の売上を増やしたい", "既存の商品・サービスに加えて、新しい収益源をつくりたい。"], ["既存のお客様に新しいサービスを提案したい", "今ある顧客ネットワークを活かして、提供できるサービスを広げたい。"], ["継続的な収益を確保したい", "一度きりの販売だけでなく、継続的な収益につながるビジネスを探している。"], ["新しい事業を始めたい", "大きな設備投資や独自の商品開発をせず、新しい事業に取り組みたい。"]];
  const audiences = [["携帯電話・スマホ関連店舗", "通信サービスやスマートフォンを取り扱う店舗。", "https://images.unsplash.com/photo-1753351056236-9b5d333dcc40?auto=format&fit=crop&fm=jpg&q=85&w=700", "スマートフォンを見ながら相談する人"], ["家電・小売店", "既存の商品販売に通信サービスを加えたい店舗。", "https://images.unsplash.com/photo-1758520388274-1b89bfe92b08?auto=format&fit=crop&fm=jpg&q=85&w=700", "店頭で商品を選ぶ人々"], ["不動産・生活サポート事業者", "住まいや生活関連サービスを提供する事業者。", "https://images.unsplash.com/photo-1758272420960-0e615980f864?auto=format&fit=crop&fm=jpg&q=85&w=700", "スマートフォンを使う女性"], ["個人事業主・その他事業者", "独自の顧客ネットワークを活かして販売したい方。", "https://images.unsplash.com/photo-1753351056236-9b5d333dcc40?auto=format&fit=crop&fm=jpg&q=85&w=700", "顧客と会話する事業者"]];
  const steps = labels => `<ol class="partner-step-list">${labels.map((x,i)=>`<li><span>0${i+1}</span><strong>${x[0]}</strong><p>${x[1]}</p></li>`).join("")}</ol>`;
  const process = [["お問い合わせ", "パートナー制度についてお問い合わせください。"], ["事業内容・販売方法の確認", "事業内容や販売チャネル、店頭での申込サポートの有無などを確認します。"], ["パートナー審査・契約", "所定の確認を行い、提携条件を取り決めます。"], ["パートナーコードの発行", "専用のパートナーコードを発行します。"], ["販売・申込サポート開始", "OPEN SIMの紹介・販売活動をスタートします。"], ["販売実績の集計・報酬のお支払い", "対象契約の利用状況や販売実績に応じて報酬をお支払いします。"]];
  return `<article class="partner-page"><header class="partner-hero"><i class="partner-hero-orbit" aria-hidden="true"></i><div class="partner-hero-inner"><span class="partner-eyebrow">OPEN SIM BUSINESS PARTNERS</span><h1>お店の新しい収益機会を、<br>OPEN SIMと。</h1><h2>販売するたびに、継続的な収益へ。</h2><p>法人・店舗・個人事業主の皆さまへ。<br>OPEN SIMの販売やお申し込みサポートを通じて、新しい収益の仕組みをつくりませんか？</p><div class="partner-hero-points"><span>月額利用料金に応じた継続報酬</span><span>販売実績に応じたインセンティブ</span><span>店舗でのお申し込みサポートにも対応</span></div><a class="partner-primary-button" data-section-link href="#partner-inquiry">販売パートナーに申し込む <b aria-hidden="true">↓</b></a><small>法人・店舗・個人事業主の方が対象です。</small></div><div class="partner-hero-art" role="img" aria-label="店頭でお客様にスマートフォンの通信サービスを案内するイメージ"><span>SIM<br>eSIM</span></div></header><section class="partner-section partner-problems"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">FOR YOUR BUSINESS</span><h2>こんなお悩みはありませんか？</h2><p>新しい収益源を増やしたい事業者様へ。</p></header>${cards(discomforts.map(([title,text])=>["BUSINESS",title,text]))}<p class="partner-center-lead">そのような事業者様に、OPEN SIMの販売パートナーという選択肢をご提案します。</p></div></section><section class="partner-section partner-about"><div class="partner-container partner-about-layout"><div><span class="partner-eyebrow">ABOUT OPEN SIM</span><h2>OPEN SIMとは？</h2></div><div><p>OPEN SIMは、NTTドコモの通信ネットワークを利用した、SIMカード・eSIM対応のモバイル通信サービスです。</p><p>お申し込み方法やお支払い方法など、利用者のニーズに合わせた選択肢を提供しています。</p><p>販売パートナー様には、OPEN SIMのサービスをご紹介いただき、お客様のお申し込みをサポートしていただきます。</p><div class="partner-sim-types"><span><b>SIMカード</b>物理SIMカードに対応</span><span><b>eSIM</b>対応端末で利用可能</span></div></div></div></section><section class="partner-section partner-reasons"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">WHY PARTNER</span><h2>パートナー様に選ばれる3つのメリット</h2></header>${cards(reasons)}</div></section><section class="partner-section partner-revenue"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">REVENUE MODEL</span><h2>販売するだけで終わらない、2つの報酬制度。</h2><p>OPEN SIMの販売パートナー制度では、継続報酬と販売インセンティブの2つの仕組みで、パートナー様の販売活動をサポートします。</p></header><div class="partner-revenue-grid"><article><span>01｜継続報酬</span><h3>月額利用料金に応じた報酬</h3><p>パートナー様経由で契約されたお客様の対象月額利用料金に対して、所定の割合で報酬をお支払いします。</p><p>対象契約の継続利用状況および契約条件に基づいて算出します。</p></article><article><span>02｜販売インセンティブ</span><h3>販売実績に応じた追加報酬</h3><p>所定の販売目標や達成条件を満たしたパートナー様には、継続報酬とは別に追加インセンティブを支給します。</p><p>支給条件・金額はパートナー制度の規定に準じます。</p></article></div><div class="partner-calc"><span>OPEN SIM の新規契約を獲得</span><b>↓</b><span>お客様が継続してサービスを利用</span><div class="partner-reward-pair"><article class="partner-reward-card partner-reward-recurring"><strong>月額継続報酬</strong><small>対象月額利用料金 × 所定の報酬率</small></article><article class="partner-reward-card partner-reward-sales"><strong>販売インセンティブ</strong><small>所定の販売条件を達成した場合</small></article></div></div></div></section><section class="partner-section partner-methods"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">PARTNER STYLE</span><h2>事業スタイルに合わせて選べる、2つの販売方法。</h2></header><div class="partner-method-grid"><article><span>01｜販売紹介パートナー</span><h3>お客様にOPEN SIMをご紹介する販売スタイル。</h3><p>お客様へOPEN SIMをご紹介いただき、専用のパートナーコードを通じてお申し込みにつなげていただきます。</p><ul><li>既存のお客様へのサービス紹介</li><li>店舗・SNS・Webサイトなどでの販売促進</li><li>専用パートナーコードによる紹介元の登録</li></ul></article><article><span>02｜店頭申込サポートパートナー</span><h3>店舗でお客様のお申し込みをサポートする販売スタイル。</h3><p>提携店舗にてサービスをご案内し、お客様のお申し込み手続きをサポートしていただきます。</p><ul><li>店舗でのサービス説明</li><li>申込フォーム入力のサポート</li><li>パートナーコードの登録</li><li>SIM・eSIMに関する基本的なご案内</li></ul><aside><strong>ご注意</strong><p>お客様ご本人による本人確認および所定の契約審査が必要です。パートナー様が契約審査を代行したり、契約成立を保証したりすることはできません。</p></aside></article></div></div></section><section class="partner-section partner-code"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">PARTNER CODE</span><h2>専用パートナーコードで、販売実績を管理。</h2><p>パートナー様ごとに専用のパートナーコードを発行します。お客様のお申し込み時にパートナーコードを登録することで、紹介元のパートナー様を識別し、対象契約の販売実績や報酬を管理します。</p></header>${steps([["パートナー契約", "OPEN SIMとのパートナー契約を締結します。"], ["専用コードの発行", "パートナー様ごとに専用コードを発行します。"], ["お客様のお申し込み", "お客様が申込時にパートナーコードを入力します。"], ["販売実績の管理", "対象契約とパートナーコードを紐づけて管理します。"], ["報酬の集計・お支払い", "契約条件に基づき、月額報酬とインセンティブを計算します。"]])}</div></section><section class="partner-section partner-audience"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">WHO WE WELCOME</span><h2>こんな事業者様を募集しています。</h2></header><div class="partner-audience-list">${audiences.map(([title,text,image,alt],i)=>`<article class="partner-audience-card partner-audience-card-${i+1}"><div class="partner-audience-photo"><img src="${image}" alt="${esc(alt)}" loading="lazy"></div><div class="partner-audience-copy"><span>PARTNER TYPE 0${i+1}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></div></article>`).join("")}</div></div></section><section class="partner-section partner-support"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">PARTNER SUPPORT</span><h2>販売活動を支えるパートナーサポート。</h2><p>OPEN SIMでは、パートナー様が販売活動を進めやすいよう、必要な情報や資料をご案内します。</p></header>${cards([["01", "商品・料金資料", "商品説明や料金プランなどの資料。"], ["02", "申込手続きのご案内", "申込方法や本人確認の手順。"], ["03", "販売促進ツール", "店頭案内や販売促進用コンテンツ。"], ["04", "サポート窓口", "お申し込みやサービスに関する案内。"]])}</div></section><section class="partner-section partner-process"><div class="partner-container"><header class="partner-section-heading"><span class="partner-eyebrow">HOW TO START</span><h2>パートナー契約から販売開始まで。</h2></header>${steps(process)}</div></section><section class="partner-section partner-faq"><div class="partner-container partner-faq-container"><header class="partner-section-heading"><span class="partner-eyebrow">FAQ</span><h2>よくあるご質問</h2></header><div>${qa}</div></div></section><section class="partner-cta" id="partner-inquiry"><div class="partner-container"><span class="partner-eyebrow">BECOME AN OPEN SIM PARTNER</span><h2>OPEN SIMと一緒に、新しいビジネスを始めませんか？</h2><p>法人・店舗・個人事業主の皆さまからのご応募をお待ちしております。</p><p>販売パートナー制度について、まずはお気軽にお問い合わせください。</p><form class="partner-inquiry-form" data-partner-form><div class="partner-form-field"><label><b>必須</b> お申し込み者</label><div class="partner-form-radio"><label><input type="radio" name="partner-type" value="個人" checked> 個人様</label><label><input type="radio" name="partner-type" value="法人"> 法人様</label></div></div><div class="partner-form-field"><label for="partner-name"><b>必須</b> ご氏名・法人名</label><input id="partner-name" name="name" required placeholder="例）山田 太郎"></div><div class="partner-form-field"><label for="partner-prefecture">都道府県 <small>任意</small></label><select id="partner-prefecture" name="prefecture"><option value="">選択してください</option>${["北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県","茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県","新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県","静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県","徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"].map(pref=>`<option>${pref}</option>`).join("")}</select></div><div class="partner-form-field"><label for="partner-phone"><b>必須</b> 電話番号</label><input id="partner-phone" name="phone" type="tel" required placeholder="例）0312345678"></div><div class="partner-form-field"><label for="partner-email"><b>必須</b> メールアドレス</label><input id="partner-email" name="email" type="email" required placeholder="例）example@example.jp"></div><label class="partner-consent"><span><b>必須</b></span><input type="checkbox" required><span><a data-route href="${routeHref("/legal/privacy/")}">個人情報取扱事項</a>に同意する</span></label><button type="submit" class="partner-submit">同意して送信 <b aria-hidden="true">→</b></button><p class="partner-form-status" data-partner-status aria-live="polite" hidden>送信機能は現在準備中です。このフォームからお問い合わせ内容は送信されません。</p></form></div></section></article>`;
}

function businessPage() {
  const concerns=[["従業員用のSIMを用意したい","社員やスタッフが業務で使用するスマートフォンの通信環境を整えたい。","♙"],["業務用と個人用の回線を分けたい","仕事とプライベートの通信環境を分けて管理したい。","▣"],["新しい端末・回線を導入したい","新規事業やプロジェクトに合わせて、必要な通信回線を用意したい。","⌁"],["通信費を見直したい","現在の通信費や利用状況を見直し、適切なプランを検討したい。","￥"]];
  const scenes=[["一般企業・オフィス","従業員の業務連絡や外出時の通信手段として。"],["物流・配送事業","配送スタッフや現場担当者の連絡用端末として。"],["小売・サービス業","店舗スタッフの業務用スマートフォンの通信環境として。"],["建設・現場関連事業","現場担当者やプロジェクトスタッフの通信手段として。"],["スタートアップ・中小企業","事業の成長やチーム体制に合わせた通信環境として。"],["その他の事業者様","企業活動に必要な通信環境の選択肢として。"]];
  const faqs=[["法人名義で申し込むことはできますか？","法人契約のお申し込みを受け付けています。必要書類やお手続きについてはお問い合わせください。"],["法人契約にはどのような書類が必要ですか？","お申し込み内容に応じて必要書類をご案内します。事前に法人お問い合わせフォームからご相談ください。"],["従業員が利用するSIMを複数申し込めますか？","ご希望の回線数や利用方法を確認のうえご案内します。"],["SIMカードとeSIMのどちらを選べますか？","対応端末やご利用環境に合わせてお選びいただけます。"],["料金プランについて相談できますか？","ご利用目的や必要な回線数をお問い合わせ時にお知らせください。"],["申し込み後、いつから利用できますか？","SIMの種類やお手続き状況により異なります。ご利用開始までの流れをご確認ください。"],["法人向けの特別料金や割引はありますか？","法人向けの条件については、お問い合わせ内容を確認のうえご案内します。"]];
  return `<article class="business-page"><header class="business-hero"><div class="business-hero-copy"><span>OPEN SIM FOR BUSINESS</span><h1>ビジネスに、もっと自由な通信を。</h1><h2>企業の通信環境を、シンプルに。</h2><p>OPEN SIMは、企業・法人のお客様の通信ニーズに合わせたモバイル通信サービスです。日々の業務やスタッフの連絡手段、事業活動に必要な通信環境をサポートします。</p><div class="business-points"><span>SIMカード・eSIMに対応</span><span>NTTドコモの通信ネットワークを利用</span><span>複数のお支払い方法に対応</span></div><a href="#business-inquiry">法人のお問い合わせ <b>›</b></a></div><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&fm=jpg&q=85&w=1400" alt="オフィスで相談するビジネスチーム" loading="lazy"></header><section class="business-section"><div class="container"><header><h2>企業の通信環境について、こんなお悩みはありませんか？</h2></header><div class="business-concerns">${concerns.map(([h,p,i])=>`<article><span>${i}</span><h3>${h}</h3><p>${p}</p></article>`).join("")}</div><p class="business-lead">企業の規模や利用目的に合わせて、OPEN SIMの導入をご検討いただけます。</p></div></section><section class="business-section business-tinted"><div class="container"><header><h2>OPEN SIMが法人のお客様に選ばれる3つの理由</h2></header><div class="business-reasons"><article><b>REASON 01</b><h3>SIMカード・eSIMに対応</h3><p>ご利用の端末や業務環境に合わせて、SIMカードまたはeSIMをお選びいただけます。</p></article><article><b>REASON 02</b><h3>ドコモ回線を利用した通信サービス</h3><p>NTTドコモの通信ネットワークを利用。4G LTE・5Gのデータ通信に対応しています。</p></article><article><b>REASON 03</b><h3>複数のお支払い方法</h3><p>クレジットカード、口座振替、PayPay、コンビニ払いなど、複数のお支払い方法に対応しています。</p></article></div></div></section><section class="business-section"><div class="container"><header><h2>さまざまなビジネスシーンで活用できます。</h2></header><div class="business-scenes">${scenes.map(([h,p],i)=>`<article><span>0${i+1}</span><h3>${h}</h3><p>${p}</p></article>`).join("")}</div></div></section><section class="business-section business-tinted"><div class="container business-plans"><div><header><h2>ご利用目的に合わせて選べる料金プラン。</h2></header><p>データ通信量に応じたプランをご用意しています。</p><div class="business-plan-grid">${[["3GB","¥1,650"],["30GB","¥2,750"],["50GB","¥3,850"],["100GB","¥4,510"]].map(([g,v])=>`<article><b>${g}</b><strong>${v}</strong><small>月額・税込</small></article>`).join("")}</div><a class="business-outline" data-route href="${routeHref("/plans/")}">料金プランの詳細を見る ›</a></div><div><header><h2>お申し込みからご利用開始まで</h2></header><ol class="business-flow">${["お問い合わせ","ご利用内容の確認","お申し込み","本人確認・契約審査","SIMのお受け取り・設定","ご利用開始"].map((x,i)=>`<li><span>0${i+1}</span>${x}</li>`).join("")}</ol></div></div></section><section class="business-section"><div class="container"><header><h2>法人契約に関するよくあるご質問</h2></header><div class="business-faq">${faqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section><section class="business-contact" id="business-inquiry"><div class="container"><span>OPEN SIM FOR BUSINESS</span><h2>法人でのご利用を検討されている方へ。</h2><p>ご利用目的や必要な回線数など、まずはお気軽にご相談ください。</p><form class="business-form"><div><label>会社名<input required name="company" placeholder="例）株式会社OPEN"></label><label>ご担当者名<input required name="name" placeholder="例）山田 太郎"></label><label>メールアドレス<input required type="email" name="email" placeholder="example@example.jp"></label><label>電話番号<input type="tel" name="phone" placeholder="03-1234-5678"></label><label>業種<input name="industry" placeholder="業種をご入力ください"></label><label>ご希望の回線数<input name="lines" placeholder="例）10回線"></label><label>ご利用目的<textarea name="purpose" rows="3"></textarea></label><label>お問い合わせ内容<textarea name="message" rows="4"></textarea></label></div><label class="business-consent"><input type="checkbox" required> 個人情報取扱事項に同意する</label><button type="submit">お問い合わせ内容を確認する ›</button><p class="business-form-status" hidden>お問い合わせフォームは現在準備中です。</p></form></div></section></article>`;
}

function storesPage() {
  const stores = [{
    name: "OPEN SIM 高田馬場店",
    image: "assets/store-takadanobaba-room.png",
    imageAlt: "OPEN SIM 高田馬場店の店内写真",
    postal: "〒169-0075",
    address: "東京都新宿区高田馬場1丁目34番1号 サンフジビル301",
    access: "山手線・西武新宿線 高田馬場駅 戸山口から徒歩3分／東西線 高田馬場駅から徒歩7分",
    phone: "03-6380-2670",
    hours: "10:00～18:30",
    holiday: "年末年始",
    map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("〒169-0075 東京都新宿区高田馬場1丁目34番1号 サンフジビル301")
  }];
  const cards = stores.map(store => `<article class="stores-card"><div class="stores-photo"><img src="${store.image}" alt="${esc(store.imageAlt)}" loading="lazy"></div><div class="stores-card-content"><span class="stores-card-label">OPEN SIM STORE</span><h2>${esc(store.name)}</h2><dl><div><dt>住所</dt><dd>${esc(store.postal)}<br>${esc(store.address)}</dd></div><div><dt>アクセス</dt><dd>${esc(store.access)}</dd></div><div><dt>電話番号</dt><dd><a href="tel:${store.phone.replaceAll("-", "")}">${esc(store.phone)}</a></dd></div><div><dt>営業時間</dt><dd>${esc(store.hours)}</dd></div><div><dt>定休日</dt><dd>${esc(store.holiday)}</dd></div></dl><a class="stores-map-link" href="${store.map}" target="_blank" rel="noopener noreferrer">Google Mapsで見る <b aria-hidden="true">↗</b></a></div></article>`).join("");
  return `<article class="stores-page"><header class="stores-hero"><i class="stores-geometry stores-geometry-a" aria-hidden="true"></i><i class="stores-geometry stores-geometry-b" aria-hidden="true"></i><span class="stores-eyebrow">OPEN SIM / STORES</span><h1>店舗一覧</h1><p>OPEN SIMの店舗情報をご案内します。ご来店の際は、所在地・営業時間をご確認ください。</p></header><section class="stores-content"><div class="stores-list-heading"><span class="stores-eyebrow">STORE INFORMATION</span><h2>店舗情報</h2></div>${cards}</section></article>`;
}

function supportFaqPage() {
  const categories = window.OPEN_SIM_FAQ_DATA || [];
  const categoryNav = categories.map(function(category, index) {
    const id = "faq-category-" + String(index + 1).padStart(2, "0");
    return "<a data-section-link href=\"#" + id + "\">" + esc(category.title) + "</a>";
  }).join("");
  const categorySections = categories.map(function(category, index) {
    const id = "faq-category-" + String(index + 1).padStart(2, "0");
    const items = category.items.map(function(item, itemIndex) {
      return "<details class=\"support-faq-item\"" + (itemIndex === 0 ? " open" : "") + "><summary><span class=\"support-faq-q-label\">Q</span><strong>" + esc(item.q) + "</strong><i aria-hidden=\"true\"></i></summary><div class=\"support-faq-answer\"><span class=\"support-faq-a-label\">A</span><p>" + esc(item.a) + "</p></div></details>";
    }).join("");
    return "<section class=\"support-faq-category\" id=\"" + id + "\"><header><span class=\"support-faq-category-number\">" + String(index + 1).padStart(2, "0") + "</span><h2>" + esc(category.title) + "</h2><small>" + category.items.length + "件</small></header><div class=\"support-faq-list\">" + items + "</div></section>";
  }).join("");
  return "<article class=\"support-faq-page\"><header class=\"support-faq-hero\"><div class=\"container support-faq-hero-inner\"><span class=\"support-faq-eyebrow\">SUPPORT / FAQ</span><h1>よくあるご質問</h1><p>料金・お支払い・お申し込み・ご利用方法について、よくいただくご質問をまとめました。</p></div><i class=\"support-faq-geometry support-faq-geometry-a\" aria-hidden=\"true\"></i><i class=\"support-faq-geometry support-faq-geometry-b\" aria-hidden=\"true\"></i></header><div class=\"container support-faq-content\"><nav class=\"support-faq-categories\" aria-label=\"質問のカテゴリ\">" + categoryNav + "</nav><div class=\"support-faq-sections\">" + categorySections + "</div><section class=\"support-faq-contact\"><span class=\"support-faq-eyebrow\">CONTACT SUPPORT</span><h2>お探しの回答が見つからない場合</h2><p>ご不明な点がございましたら、お問い合わせページをご確認ください。</p><a data-route href=\"" + routeHref("/support/contact/") + "\">お問い合わせはこちら <b aria-hidden=\"true\">→</b></a></section></div></article>";
}

function afterApplicationPage() {
  const stages = [
    ["お申し込み完了", "WEBまたは店舗でのお申し込みが完了します。登録したメールアドレスに届く受付案内をご確認ください。"],
    ["本人確認・審査", "お申し込み内容および本人確認情報を確認します。確認に必要な情報に不足がある場合は、追加対応をお願いすることがあります。"],
    ["審査結果の確認", "審査が完了すると、次の手続きへ進みます。追加確認や書類の再提出が必要な場合は、案内に従ってご対応ください。"],
    ["SIMの発送・eSIMの発行", "SIMカードの場合は発送準備・配送へ、eSIMの場合は発行手続きへ進みます。"],
    ["開通手続き", "SIMの種類に応じて、マイページなどから開通手続きを行います。"],
    ["ご利用開始", "開通が完了すると、OPEN SIMの通信サービスをご利用いただけます。"]
  ].map(function(item,i) {
    return "<article class=\"after-app-stage\"><span>0" + (i+1) + "</span><div><h3>" + item[0] + "</h3><p>" + item[1] + "</p></div></article>";
  }).join("");
  const statusWays = [
    ["マイページで確認", "マイページにログインし、お申し込み履歴から現在の受付状況をご確認ください。", "/mypage/", "マイページへ"],
    ["メールで確認", "お申し込み時に登録したメールアドレスをご確認ください。迷惑メールフォルダに振り分けられている場合もあります。", "/support/faq/", "よくあるご質問"]
  ].map(function(item,i) {
    return "<article class=\"after-app-status-card\"><span>0" + (i+1) + "</span><h3>" + item[0] + "</h3><p>" + item[1] + "</p><a data-route href=\"" + routeHref(item[2]) + "\">" + item[3] + " <b aria-hidden=\"true\">→</b></a></article>";
  }).join("");
  const simKinds = [
    ["SIMカードの場合", ["SIMカードを受け取る","マイページにログインする","開通手続きを行う","SIMカードを端末に取り付ける","必要な通信設定を行い、利用開始"], "SIMカードの開通が完了した日", "SIMカードのお受け取りについて", "/application/receive-sim/"],
    ["eSIMの場合", ["本人確認・審査の完了","eSIMの発行","案内に従ってeSIMを端末に設定","必要な通信設定を行い、利用開始"], "eSIMの発行完了日", "eSIMの設定方法について", "/plans/esim/"]
  ].map(function(item) {
    const list = item[1].map(function(label,i) { return "<li><span>0" + (i+1) + "</span><strong>" + label + "</strong></li>"; }).join("");
    return "<article class=\"after-app-sim-card\"><h3>" + item[0] + "</h3><ol>" + list + "</ol><div class=\"after-app-start-date\"><small>利用開始日</small><strong>" + item[2] + "</strong></div><a data-route href=\"" + routeHref(item[4]) + "\">" + item[3] + " <b aria-hidden=\"true\">→</b></a></article>";
  }).join("");
  const changeExamples = ["SIMカードとeSIMの選択を間違えた","料金プランを間違えて選択した","登録した住所や連絡先に誤りがある","MNPの申し込み内容を確認したい"].map(function(text,i) {
    return "<li><span>0" + (i+1) + "</span>" + text + "</li>";
  }).join("");
  const cancelSteps = ["お申し込み状況を確認する","キャンセル受付条件を確認する","指定の窓口から手続きを行う","キャンセル完了を確認する"].map(function(text,i) {
    return "<li><span>0" + (i+1) + "</span><strong>" + text + "</strong></li>";
  }).join("");
  const questions = [
    ["申し込みが正常に完了しているか、どこで確認できますか？","マイページのお申し込み履歴、または登録したメールアドレスに届く受付案内をご確認ください。メールが見当たらない場合は、迷惑メールフォルダもご確認ください。"],
    ["申し込み後、審査にはどのくらい時間がかかりますか？","審査にかかる時間は、お申し込み内容や確認状況によって異なります。マイページや登録メールに届く案内をご確認ください。"],
    ["本人確認書類に不備があった場合はどうすればよいですか？","マイページまたは登録メールに届く案内をご確認のうえ、追加確認や書類の再提出など、必要な手続きを行ってください。"],
    ["申し込み完了後、プランやSIMの種類を変更できますか？","お申し込みの進行状況によっては、内容の変更を承ることができない場合があります。マイページで状況をご確認のうえ、お問い合わせください。"],
    ["申し込み後にキャンセルできますか？","キャンセルをお受けできるかどうかは、お申し込みの進行状況などによって異なります。まずマイページで状況をご確認ください。"],
    ["SIMカードを受け取っただけで料金は発生しますか？","SIMカードは開通が完了した日が利用開始日となります。カードを受け取った後、マイページから開通手続きを行ってください。"],
    ["eSIMはいつから利用できますか？","eSIMの発行が完了した日が利用開始日となります。発行後、案内に従って端末設定と通信設定を行ってください。"],
    ["申し込み後、メールが届きません。どうすればよいですか？","登録したメールアドレスに誤りがないか、迷惑メールフォルダに振り分けられていないかをご確認ください。見つからない場合は、お問い合わせ窓口へご連絡ください。"],
    ["MNPで申し込んだ場合、いつ電話番号が切り替わりますか？","電話番号の切り替え時期や手続き方法は、お申し込み内容と案内によって異なります。マイページまたは登録メールに届く案内をご確認ください。"]
  ].map(function(item,i) {
    return "<details class=\"after-app-faq\"><summary><span>Q" + (i+1) + "</span><strong>" + item[0] + "</strong><i aria-hidden=\"true\"></i></summary><p>" + item[1] + "</p></details>";
  }).join("");
  const help = [
    ["マイページ","お申し込み状況や契約内容を確認する。","マイページへ","/mypage/"],
    ["SIMのお受け取り","SIMカードの配送や受け取り、eSIMの開通について確認する。","お受け取り方法を確認する","/application/receive-sim/"],
    ["初期設定・APN設定","SIMの取り付けや通信設定について確認する。","初期設定を確認する","/support/apn/"],
    ["お問い合わせ","お申し込みや審査について解決しない場合は、サポート窓口へお問い合わせください。","お問い合わせはこちら","/support/contact/"]
  ].map(function(item,i) {
    return "<a data-route class=\"after-app-help-card\" href=\"" + routeHref(item[3]) + "\"><span>0" + (i+1) + "</span><h3>" + item[0] + "</h3><p>" + item[1] + "</p><strong>" + item[2] + " <b aria-hidden=\"true\">→</b></strong></a>";
  }).join("");
  return "<article class=\"after-application-page\"><header class=\"after-app-hero\"><div class=\"after-app-hero-inner\"><span class=\"after-app-eyebrow\">AFTER APPLICATION</span><h1>お申し込み完了後の流れ</h1><h2>お申し込み後の手続きについてご案内します。</h2><p>OPEN SIMへのお申し込み後は、本人確認・審査を経て、SIMカードの発送またはeSIMの発行へ進みます。お申し込み内容やSIMの種類によって、その後のお手続きが異なります。</p><a data-route href=\"" + routeHref("/mypage/") + "\">マイページで申し込み状況を確認する <b aria-hidden=\"true\">›</b></a></div><i class=\"after-app-geometry after-app-geometry-a\" aria-hidden=\"true\"></i><i class=\"after-app-geometry after-app-geometry-b\" aria-hidden=\"true\"></i></header>" +
    "<div class=\"container after-app-content\"><section class=\"after-app-flow-section\"><div class=\"after-app-section-heading\"><span class=\"after-app-eyebrow\">APPLICATION FLOW</span><h2>お申し込み後の基本的な流れ</h2></div><div class=\"after-app-flow-list\">" + stages + "</div><aside class=\"after-app-caution\"><strong>ご注意ください</strong><p>お申し込みが完了した時点では、通信サービスの利用開始とはなりません。SIMの種類に応じた開通手続きが必要です。</p></aside></section>" +
    "<section class=\"after-app-status-section\"><div class=\"after-app-section-heading\"><span class=\"after-app-eyebrow\">APPLICATION STATUS</span><h2>お申し込み状況を確認する</h2><p>お申し込み完了後の受付状況や審査状況は、マイページまたは登録メールに届くご案内をご確認ください。</p></div><div class=\"after-app-status-grid\">" + statusWays + "</div><aside class=\"after-app-review-note\"><h3>本人確認書類や申込内容に不備があった場合</h3><p>本人確認書類の不鮮明、入力内容と書類情報の相違などにより、追加確認が必要となる場合があります。マイページまたは登録メールに届く案内をご確認のうえ、必要な手続きを行ってください。</p><a data-route href=\"" + routeHref("/support/contact/") + "\">解決しない場合はお問い合わせ <b aria-hidden=\"true\">→</b></a></aside></section>" +
    "<section class=\"after-app-sim-section\"><div class=\"after-app-section-heading\"><span class=\"after-app-eyebrow\">SIM TYPE</span><h2>SIMの種類別｜ご利用開始までの流れ</h2><p>SIMの種類によって、開通手続きと利用開始日が異なります。</p></div><div class=\"after-app-sim-grid\">" + simKinds + "</div></section>" +
    "<section class=\"after-app-billing-section\"><div class=\"after-app-section-heading\"><span class=\"after-app-eyebrow\">BILLING START</span><h2>いつから料金が発生しますか？</h2><p>OPEN SIMでは、SIMの種類に応じて利用開始日が異なります。</p></div><div class=\"after-app-billing-grid\"><article><span>SIMカード</span><small>SIMカードの開通完了日</small><strong>開通日 ＝ 利用開始日</strong><p>SIMカードを受け取った後、マイページから開通手続きを行います。開通が完了した日が利用開始日となります。</p></article><article><span>eSIM</span><small>eSIMの発行完了日</small><strong>発行完了日 ＝ 利用開始日</strong><p>eSIMの発行が完了した日が利用開始日となります。</p></article></div><div class=\"after-app-monthly-fee\"><strong>毎月の課金日について</strong><p>毎月の課金日は、利用開始日を基準とします。詳しい請求タイミングやお支払い方法については、料金・お支払いページをご確認ください。</p><a data-route href=\"" + routeHref("/plans/payment/") + "\">料金・お支払いについて <b aria-hidden=\"true\">→</b></a></div></section>" +
    "<section class=\"after-app-change-section\"><div class=\"after-app-section-heading\"><span class=\"after-app-eyebrow\">CHANGE OR CANCEL</span><h2>申し込み内容の変更・キャンセルについて</h2></div><div class=\"after-app-change-grid\"><article class=\"after-app-change-card\"><span class=\"after-app-eyebrow\">CHANGE</span><h3>申し込み内容を変更したい場合</h3><p>お申し込み完了後に、プランやSIMの種類、登録情報などの変更をご希望の場合は、まずマイページにてお申し込み状況をご確認ください。</p><p>お申し込みの進行状況によっては、内容の変更を承ることができない場合があります。</p><h4>変更したい内容の例</h4><ul>" + changeExamples + "</ul><a data-route href=\"" + routeHref("/support/contact/") + "\">申し込み内容の確認・変更について問い合わせる <b aria-hidden=\"true\">→</b></a></article><article class=\"after-app-change-card\"><span class=\"after-app-eyebrow\">CANCELLATION</span><h3>お申し込みをキャンセルしたい場合</h3><p>お申し込みのキャンセルをご希望の場合は、まず現在のお申し込み状況をご確認ください。</p><p>お申し込みの進行状況や審査・発送準備の状況によって、キャンセルをお受けできるかどうかが異なります。</p><ol>" + cancelSteps + "</ol><strong class=\"after-app-warning\">キャンセルに関するご注意</strong><p>お申し込みの進行状況によっては、キャンセルを承ることができない場合があります。SIMカードの発送準備やeSIMの発行が進んでいる場合など、具体的な受付条件については事前にご確認ください。</p><a data-route href=\"" + routeHref("/support/contact/") + "\">キャンセルについて問い合わせる <b aria-hidden=\"true\">→</b></a></article></div></section>" +
    "<section class=\"after-app-contract\"><details><summary><span>契約・制度について</span><strong>初期契約解除について</strong><i aria-hidden=\"true\"></i></summary><p>通信サービスの契約には、一定の条件のもとで初期契約解除制度が適用される場合があります。対象となる契約、申出期間、手続き方法などは、OPEN SIMの契約条件および重要事項説明をご確認ください。</p><p>初期契約解除の対象や手続き方法については、契約時に交付される書面をご確認ください。</p><a data-route href=\"" + routeHref("/legal/terms/") + "\">契約条件・利用規約を確認する <b aria-hidden=\"true\">→</b></a></details></section>" +
    "<section class=\"after-app-faq-section\"><div class=\"after-app-section-heading\"><span class=\"after-app-eyebrow\">FAQ</span><h2>申込完了後のよくあるご質問</h2></div><div class=\"after-app-faq-list\">" + questions + "</div></section>" +
    "<section class=\"after-app-help-section\"><div class=\"after-app-section-heading\"><span class=\"after-app-eyebrow\">NEED HELP?</span><h2>お困りの場合はこちら</h2></div><div class=\"after-app-help-grid\">" + help + "</div></section></div></article>";
}

function receiveSimPage() {
  const physicalSteps = [
    ["Webでお申し込み", "お申し込みフォームから必要事項をご入力ください。"],
    ["本人確認・審査", "お申し込み内容および本人確認情報を確認します。"],
    ["SIMカードの発送", "発送準備が完了した後、ご登録住所へ発送します。"],
    ["SIMカードのお受け取り", "ご自宅でSIMカードをお受け取りください。"],
    ["初期設定・ご利用開始", "SIMカードを端末に取り付け、必要な初期設定を行います。"]
  ];
  const physicalMarkup = physicalSteps.map(function(step,i) {
    return "<article class=\"receive-physical-step\"><span>0" + (i+1) + "</span><div><h3>" + step[0] + "</h3><p>" + step[1] + "</p></div></article>";
  }).join("");
  const eSimCases = [
    ["CASE 01", "本人確認・審査が完了している場合", ["お申し込み完了","開通手続きのご案内を確認","eSIMを端末に設定","通信設定を行い、ご利用開始"]],
    ["CASE 02", "追加の本人確認・審査が必要な場合", ["本人確認に必要な手続きを行う","審査完了の案内を待つ","開通手続きの案内に従って設定","通信設定を行い、ご利用開始"]]
  ].map(function(item) {
    const flow = item[2].map(function(label,i) {
      return "<li><span>0" + (i+1) + "</span><strong>" + label + "</strong></li>";
    }).join("");
    return "<article class=\"receive-esim-case\"><span class=\"receive-esim-case-label\">" + item[0] + "</span><h3>" + item[1] + "</h3><ol>" + flow + "</ol></article>";
  }).join("");
  const notices = [
    "お申し込み時に登録された住所に誤りがないか、事前にご確認ください。",
    "ご不在の場合は、配送会社の不在票や案内に従って再配達のお手続きをお願いします。",
    "審査状況、天候、配送状況などによっては、お届けまでに通常よりお時間をいただく場合があります。",
    "お届けできず商品が返送された場合の対応は、お申し込み前にご確認ください。"
  ].map(function(text,i) {
    return "<li><span>0" + (i+1) + "</span><p>" + text + "</p></li>";
  }).join("");
  const checks = [
    ["端末の対応状況","ご利用予定の端末がSIMカードまたはeSIMに対応していることをご確認ください。","対応端末を確認する","/features/coverage/"],
    ["初期設定","ご利用開始には、端末へのSIM設定やAPN設定などが必要になる場合があります。","初期設定・APN設定を見る","/support/apn/"],
    ["通信の確認","設定完了後、データ通信や音声通話などが正常に利用できることをご確認ください。","APN設定について","/support/apn/"]
  ].map(function(item,i) {
    return "<article class=\"receive-start-check\"><span>0" + (i+1) + "</span><h3>" + item[0] + "</h3><p>" + item[1] + "</p><a data-route href=\"" + routeHref(item[3]) + "\">" + item[2] + " <b aria-hidden=\"true\">→</b></a></article>";
  }).join("");
  const faqItems = [
    ["SIMカードは申し込み後、どのくらいで届きますか？","発送準備が完了した後、順次発送します。実際の配送日数は発送地域・審査状況・天候・配送状況などによって異なります。"],
    ["不在でSIMカードを受け取れなかった場合はどうすればよいですか？","配送会社の不在票や案内に従って、再配達のお手続きをお願いします。"],
    ["eSIMは申し込み後すぐに利用できますか？","お申し込み内容と本人確認・審査の完了状況に応じて、開通手続きへ進むことができます。開通のご案内を確認し、画面の案内に沿って設定してください。"],
    ["eSIMを利用するには何が必要ですか？","eSIMに対応した端末が必要です。お申し込み前に対応端末をご確認ください。"],
    ["SIMカードを受け取った後、何をすればよいですか？","SIMカードを端末に取り付け、必要に応じて初期設定やAPN設定を行ってください。設定後、データ通信や音声通話が利用できることをご確認ください。"]
  ].map(function(item,i) {
    return "<details class=\"receive-faq-item\"><summary><span>Q" + (i+1) + "</span><strong>" + item[0] + "</strong><i aria-hidden=\"true\"></i></summary><p>" + item[1] + "</p></details>";
  }).join("");
  return "<article class=\"receive-sim-page\"><header class=\"receive-sim-hero\"><div class=\"receive-sim-hero-inner\"><span class=\"receive-sim-eyebrow\">GETTING STARTED</span><h1>SIMのお受け取り・ご利用開始</h1><div class=\"receive-sim-type-cards\"><article><span class=\"receive-type-icon receive-type-physical\" aria-hidden=\"true\">SIM</span><div><h3>SIMカード</h3><p>配送で受け取る</p></div></article><article><span class=\"receive-type-icon receive-type-esim\" aria-hidden=\"true\">eSIM</span><div><h3>eSIM</h3><p>オンラインで開通</p></div></article></div></div><i class=\"receive-sim-geometry receive-sim-geometry-a\" aria-hidden=\"true\"></i><i class=\"receive-sim-geometry receive-sim-geometry-b\" aria-hidden=\"true\"></i></header>" +
    "<div class=\"container receive-sim-content\"><section class=\"receive-physical-section\"><div class=\"receive-sim-heading\"><span class=\"receive-sim-eyebrow\">PHYSICAL SIM</span><h2>SIMカードのお受け取り</h2><h3>ご自宅でSIMカードをお受け取りいただけます。</h3><p>Webでお申し込みの場合、審査および発送準備が完了した後、ご登録いただいた住所へSIMカードをお届けします。</p></div><div class=\"receive-delivery-time\"><span>お届けまでの期間</span><strong>発送準備完了後、順次発送</strong><small>※実際の配送日数は、発送地域・審査状況・天候・配送状況などによって異なります。</small></div><div class=\"receive-sim-heading receive-flow-heading\"><span class=\"receive-sim-eyebrow\">DELIVERY FLOW</span><h2>SIMカードのお受け取りからご利用開始まで</h2></div><div class=\"receive-physical-flow\">" + physicalMarkup + "</div><div class=\"receive-delivery-notice\"><h3>お受け取りに関する注意事項</h3><ul>" + notices + "</ul></div><nav class=\"receive-related-links\" aria-label=\"SIMカードのお受け取りに関連するページ\"><a data-route href=\"" + routeHref("/application/preparation/") + "\">お申し込み準備 <b aria-hidden=\"true\">→</b></a><a data-route href=\"" + routeHref("/support/apn/") + "\">初期設定・APN設定 <b aria-hidden=\"true\">→</b></a><a data-route href=\"" + routeHref("/support/faq/") + "\">よくあるご質問 <b aria-hidden=\"true\">→</b></a></nav></section>" +
    "<section class=\"receive-esim-section\"><div class=\"receive-sim-heading\"><span class=\"receive-sim-eyebrow\">eSIM ACTIVATION</span><h2>eSIMのご利用開始</h2><h3>SIMカードの到着を待たずに、オンラインで開通手続きができます。</h3><p>eSIMは、お申し込み内容と本人確認・審査の完了状況に応じて、開通手続きへ進むことができます。</p><small>※ご利用にはeSIM対応端末が必要です。</small><a data-route href=\"" + routeHref("/plans/esim/") + "\">eSIM対応端末を確認する <b aria-hidden=\"true\">›</b></a></div><h3 class=\"receive-esim-only-heading\">eSIMのみをお申し込みの場合</h3><div class=\"receive-esim-cases\">" + eSimCases + "</div><p class=\"receive-esim-note\">開通のご案内や設定方法は、お申し込み内容・本人確認および審査の状況によって異なります。案内に沿ってお手続きください。</p></section>" +
    "<section class=\"receive-start-section\"><div class=\"receive-sim-heading\"><span class=\"receive-sim-eyebrow\">BEFORE YOU START</span><h2>ご利用開始前にご確認ください</h2></div><div class=\"receive-start-grid\">" + checks + "</div></section>" +
    "<section class=\"receive-faq-section\"><div class=\"receive-sim-heading\"><span class=\"receive-sim-eyebrow\">FAQ</span><h2>よくあるご質問</h2></div><div class=\"receive-faq-list\">" + faqItems + "</div></section>" +
    "<section class=\"receive-sim-cta\"><span class=\"receive-sim-eyebrow\">NEXT STEP</span><h2>OPEN SIMのご利用を始めましょう。</h2><p>お申し込み前の準備から、ご利用開始までの手順をご案内します。</p><div class=\"receive-sim-cta-actions\"><a class=\"receive-cta-primary\" data-route href=\"" + routeHref("/application/web/") + "\">お申し込みはこちら <b aria-hidden=\"true\">›</b></a><a class=\"receive-cta-secondary\" data-route href=\"" + routeHref("/support/apn/") + "\">初期設定・APN設定を見る <b aria-hidden=\"true\">→</b></a></div></section>" +
    "<nav class=\"receive-more-links\" aria-label=\"関連ページ\"><a data-route href=\"" + routeHref("/application/preparation/") + "\">お申し込み準備</a><a data-route href=\"" + routeHref("/application/store/") + "\">店舗でお申し込み</a><a data-route href=\"" + routeHref("/support/faq/") + "\">よくあるご質問</a></nav></div></article>";
}

function storeApplicationPage() {
  const storeUrl = routeHref("/stores/");
  const flow = [
    ["取扱店舗を探す", "お近くのOPEN SIM取扱店舗をご確認ください。店舗一覧から所在地や営業時間、受付可能な手続き内容をご覧いただけます。"],
    ["事前に問い合わせる", "ご希望の手続きが店舗で受け付け可能か、来店予約が必要かを事前にご確認ください。必要書類やお支払い方法、商品の受け取り方法もあわせてお問い合わせください。"],
    ["店舗で申し込む", "ご来店後、店舗スタッフの案内に沿ってお申し込みください。ご希望のプランやオプションなど、契約内容について確認しながら手続きを進めます。"],
    ["契約内容・費用を確認する", "お申し込み内容、初期費用、月額料金、お支払い方法などをご確認ください。不明な点がある場合は、申込確定前に店舗スタッフへお尋ねください。"],
    ["商品を受け取る", "SIMカードや商品の受け取り方法・時期は、店舗や在庫状況によって異なる場合があります。申込時に店舗スタッフへご確認ください。"]
  ];
  const overview = flow.map(function(step,i) {
    return "<a data-section-link href=\"#store-step-" + (i+1) + "\"><span>0" + (i+1) + "</span><strong>" + step[0] + "</strong></a>";
  }).join("");
  const steps = flow.map(function(step,i) {
    return "<article class=\"store-application-step\" id=\"store-step-" + (i+1) + "\"><span class=\"store-application-step-number\">0" + (i+1) + "</span><div><h3>" + step[0] + "</h3><p>" + step[1] + "</p>" + (i === 0 ? "<a data-route href=\"" + storeUrl + "\">お近くの取扱店舗を探す <b aria-hidden=\"true\">→</b></a>" : "") + "</div></article>";
  }).join("");
  const checklist = [
    ["受付内容", "新規契約・MNPなど、ご希望の手続きが可能か", "/plans/"],
    ["来店予約", "予約が必要か、受付可能な日時", "/application/store/"],
    ["必要なもの", "本人確認書類など、当日持参するもの", "/application/preparation/"],
    ["お支払い", "初期費用のお支払い方法", "/plans/payment/"],
    ["受け取り", "SIMカード・商品の受け取り方法と時期", "/application/receive-sim/"]
  ].map(function(item,i) {
    return "<a class=\"store-application-check\" data-route href=\"" + routeHref(item[2]) + "\"><span>0" + (i+1) + "</span><div><h3>" + item[0] + "</h3><p>" + item[1] + "</p><small>詳しく見る <b aria-hidden=\"true\">→</b></small></div></a>";
  }).join("");
  const notes = [
    "店舗によって、受付可能な契約内容・対応時間・手続き方法が異なる場合があります。",
    "来店予約の要否や受付状況は、事前に希望店舗へご確認ください。",
    "初期費用・月額料金は、お申し込み内容によって異なります。料金ページもあわせてご確認ください。",
    "商品のお渡し時期や受け取り方法は、店舗の在庫状況・運用によって異なる場合があります。"
  ].map(function(note,i) {
    return "<li><span>0" + (i+1) + "</span><p>" + note + "</p></li>";
  }).join("");
  const faqs = [
    ["店舗で申し込む場合、来店予約は必要ですか？","来店予約の要否や受付可能な日時は店舗によって異なります。ご来店前に希望店舗へお問い合わせください。"],
    ["どの店舗でも同じ手続きができますか？","受付可能な契約内容や手続き方法は店舗によって異なる場合があります。希望する手続きに対応しているか、事前に店舗へご確認ください。"],
    ["来店時に必要なものは何ですか？","本人確認書類など、当日必要なものは手続き内容によって異なる場合があります。来店前に希望店舗へご確認ください。"],
    ["申し込んだ当日にSIMカードを受け取れますか？","受け取り方法や時期は店舗や在庫状況によって異なります。申込時に店舗スタッフへご確認ください。"],
    ["初期費用や月額料金はどこで確認できますか？","料金プラン詳細ページでご確認いただけます。お申し込み内容によって費用が異なるため、不明な点は申込確定前に店舗スタッフへお尋ねください。"]
  ].map(function(item,i) {
    return "<details class=\"store-application-faq\"><summary><span>Q" + (i+1) + "</span><strong>" + item[0] + "</strong><i aria-hidden=\"true\"></i></summary><p>" + item[1] + "</p></details>";
  }).join("");
  return "<article class=\"store-application-page\"><header class=\"store-application-hero\"><div class=\"store-application-hero-inner\"><span class=\"store-application-eyebrow\">IN-STORE APPLICATION</span><h1>店舗でのお申し込み</h1><h2>スタッフに相談しながら、安心してお申し込み。</h2><p>OPEN SIM は、取扱店舗でのお申し込みにも対応しています。店舗での手続きをご希望の方は、お近くの取扱店舗をご確認ください。</p><p>お申し込みの受付内容や手続き方法は店舗によって異なる場合があります。ご来店前に、各店舗へお問い合わせいただくとスムーズです。</p><a class=\"store-application-primary\" data-route href=\"" + storeUrl + "\">お近くの取扱店舗を探す <b aria-hidden=\"true\">›</b></a></div><figure class=\"store-application-hero-photo\"><img src=\"assets/store-application-hero.jpg\" alt=\"店舗でスマートフォンを持つスタッフ\" fetchpriority=\"high\"></figure><i class=\"store-application-geometry store-application-geometry-a\" aria-hidden=\"true\"></i><i class=\"store-application-geometry store-application-geometry-b\" aria-hidden=\"true\"></i></header>" +
    "<div class=\"container store-application-content\"><section class=\"store-application-flow\"><div class=\"store-application-heading\"><span class=\"store-application-eyebrow\">APPLICATION FLOW</span><h2>店舗でのお申し込みの流れ</h2><p>店舗でのお申し込みは、以下の流れで進みます。</p></div><nav class=\"store-application-overview\" aria-label=\"店舗でのお申し込みの流れ\">" + overview + "</nav><div class=\"store-application-step-list\">" + steps + "</div></section>" +
    "<section class=\"store-application-checklist\"><div class=\"store-application-heading\"><span class=\"store-application-eyebrow\">BEFORE YOUR VISIT</span><h2>ご来店前にご確認ください</h2><h3 class=\"store-application-checklist-title\">ご来店前のチェックリスト</h3><p>ご希望の店舗へ、以下の内容を事前にご確認ください。</p></div><div class=\"store-application-check-grid\">" + checklist + "</div></section>" +
    "<section class=\"store-application-notes\"><div class=\"store-application-heading\"><span class=\"store-application-eyebrow\">IMPORTANT NOTES</span><h2>店舗でのお申し込みに関する注意事項</h2></div><div class=\"store-application-note-panel\"><h3>お申し込み前にご確認ください</h3><ul>" + notes + "</ul><a data-route href=\"" + routeHref("/plans/detail/") + "\">料金・プランを確認する <b aria-hidden=\"true\">→</b></a></div></section>" +
    "<section class=\"store-application-faq-section\"><div class=\"store-application-heading\"><span class=\"store-application-eyebrow\">FAQ</span><h2>店舗でのお申し込みに関するよくあるご質問</h2></div><div class=\"store-application-faq-list\">" + faqs + "</div></section>" +
    "<section class=\"store-application-cta\"><span class=\"store-application-eyebrow\">FIND A STORE</span><h2>お近くの OPEN SIM 取扱店舗をお探しですか？</h2><p>店舗一覧から取扱店舗をご確認のうえ、来店前に受付内容・予約の要否をお問い合わせください。</p><a data-route href=\"" + storeUrl + "\">お近くの取扱店舗を探す <b aria-hidden=\"true\">›</b></a></section></div></article>";
}

function webApplicationPage() {
  const applicationUrl = "https://www.opensim.co.jp/order";
  const materials = [
    ["本人確認書類", "必須", "契約者ご本人の本人確認書類をご用意ください。利用可能な書類や撮影が必要な面・ページは、本人確認の案内をご確認ください。", "本人確認について", "/application/identity-verification/"],
    ["メールアドレス", "連絡用", "会員登録およびお申し込みに関する連絡を受信できるメールアドレスをご用意ください。", "メールアドレスはお客様IDとして使用します。", ""],
    ["お支払い方法", "事前確認", "お申し込み時に選択できるお支払い方法をご確認ください。", "お支払い方法", "/plans/payment/"],
    ["MNP情報", "MNP利用時", "電話番号を引き継ぐ場合は、現在ご利用中の電話番号、MNP予約番号および有効期限をご確認ください。", "MNPについて", "/plans/mnp-in/"],
    ["EID", "eSIM利用時", "eSIMのお申し込みでは、申込画面でEIDの入力が必要となる場合があります。端末のEIDをご確認ください。", "eSIM対応端末", "/plans/esim/"],
    ["紹介コード", "利用する場合", "紹介コードを利用する場合は、お申し込み前に紹介者からコードをご確認ください。", "紹介特典", ""]
  ].map(function(item, i) {
    const linkMarkup = item[4] ? "<a href=\"" + routeHref(item[4]) + "\" data-route>" + item[3] + " <b aria-hidden=\"true\">›</b></a>" : "<span class=\"web-application-card-foot\">" + item[3] + "</span>";
    return "<article class=\"web-application-material\"><div class=\"web-application-material-top\"><span>0" + (i + 1) + "</span><small>" + item[1] + "</small></div><h3>" + item[0] + "</h3><p>" + item[2] + "</p>" + linkMarkup + "</article>";
  }).join("");
  const steps = [
    ["契約方法を選択", "新しい電話番号で契約するか、現在の電話番号を引き継いでMNPで申し込むかを選択します。"],
    ["SIM・プランを選択", "SIMカードまたはeSIMを選択し、ご希望の料金プラン・端末・オプションを選びます。"],
    ["会員登録・ログイン", "会員登録またはログインが必要な場合は、メールアドレスなどを登録してお手続きします。"],
    ["お客様情報を入力", "お名前、連絡先、住所など、申込画面に表示される必須項目を入力します。"],
    ["本人確認を行う", "案内に従って本人確認書類をアップロードし、オンライン本人確認を完了します。"],
    ["お届け先を指定", "SIMカードのお届け先を入力します。本人確認書類と異なる住所への配送には事前のオンライン本人確認が必要です。"],
    ["内容・料金を確認", "プラン、オプション、初期費用、月額料金、お届け先などを確認して申込を確定します。"],
    ["申込完了", "申込完了画面および登録メールアドレス宛の案内をご確認ください。"]
  ];
  const details = steps.map(function(step, i) {
    return "<article class=\"web-application-step\" id=\"application-step-" + (i + 1) + "\"><span class=\"web-application-step-number\">0" + (i + 1) + "</span><div><h3>" + step[0] + "</h3><p>" + step[1] + "</p></div></article>";
  }).join("");
  const notes = [
    ["本人確認について", "本人確認書類は、申込画面の案内に従ってアップロードしてください。必要な面・ページを含めてご用意ください。", "/application/identity-verification/"],
    ["SIMカードのお届け先について", "SIMカードは本人確認書類に記載された住所と異なる住所への配送も可能です。ただし、その場合は事前にオンライン本人確認を完了していただく必要があります。", "/application/receive-sim/"],
    ["申込完了後のご案内について", "申込完了画面および登録メールアドレス宛の案内をご確認ください。", "/application/after-application/"]
  ].map(function(note, i) {
    return "<article class=\"web-application-note\"><span>0" + (i + 1) + "</span><div><h3>" + note[0] + "</h3><p>" + note[1] + "</p><a class=\"web-application-note-link\" data-route href=\"" + routeHref(note[2]) + "\">詳しく見る <b aria-hidden=\"true\">→</b></a></div></article>";
  }).join("");
  return "<article class=\"web-application-page\"><header class=\"web-application-hero\"><div class=\"web-application-hero-inner\"><span class=\"web-application-eyebrow\">ONLINE APPLICATION</span><h1>WEBお申し込み</h1><a class=\"web-application-primary\" href=\"" + applicationUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">WEBでお申し込む <b aria-hidden=\"true\">›</b></a></div><div class=\"web-application-hero-art\" aria-hidden=\"true\"><div class=\"web-app-phone\"><span></span><i>OPEN SIM</i><b>お申し込み</b><em></em><em></em><em></em><strong>内容を確認して進む</strong></div><i class=\"web-app-orbit\"></i><i class=\"web-app-square\"></i></div><i class=\"web-application-hero-geometry\" aria-hidden=\"true\"></i></header>" +
    "<div class=\"container web-application-content\"><section class=\"web-application-preparation\"><div class=\"web-application-heading\"><span class=\"web-application-eyebrow\">GET READY</span><h2>お申し込みを始める前に、以下をご用意ください。</h2></div><div class=\"web-application-material-grid\">" + materials + "</div><aside class=\"web-application-info\"><strong>ご確認ください</strong><p>MNP予約番号やEIDの入力要否・入力方法は、選択した申込内容によって異なります。実際の申込画面に表示される案内に従ってください。</p></aside></section>" +
    "<section class=\"web-application-flow\"><div class=\"web-application-heading\"><span class=\"web-application-eyebrow\">APPLICATION FLOW</span><h2>お申し込みの流れ</h2><p>お申し込みは、以下の流れで進みます。画面の案内に従って、必要事項の入力と確認を行ってください。</p></div><div class=\"web-application-step-list\">" + details + "</div></section>" +
    "<section class=\"web-application-notes\"><div class=\"web-application-heading\"><span class=\"web-application-eyebrow\">IMPORTANT NOTES</span><h2>お申し込み時の注意事項</h2></div><div class=\"web-application-note-grid\">" + notes + "</div></section>" +
    "<section class=\"web-application-cta\"><span class=\"web-application-eyebrow\">READY TO APPLY</span><h2>準備ができたら、お申し込みへ。</h2><p>必要な書類や情報をご用意のうえ、WEBからお申し込みください。</p><a href=\"" + applicationUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">WEBでお申し込む <b aria-hidden=\"true\">›</b></a></section></div></article>";
}

function identityVerificationPage() {
  const materials = [
    ["01", "本人確認書類", "マイナンバーカード、運転免許証、在留カード・特別永住者証明書など、申込画面で選択できる書類をご用意ください。", "記載された氏名・住所・生年月日が、お申し込み内容と一致しているか、有効期限内かをご確認ください。"],
    ["02", "スマートフォン", "お申し込みに使用するスマートフォンをご用意ください。", "本人確認用アプリのインストールと、カメラ・ICチップの読み取りを行います。画面の案内に沿って操作してください。"],
    ["03", "明るく安定した場所", "書類の読み取りや顔写真の撮影を行います。", "反射や影を避け、端末や書類が手や指で隠れないようにしてください。顔撮影では帽子・マスク・サングラスを外してください。"]
  ].map(function(item) {
    return "<article class=\"identity-material\"><span>" + item[0] + "</span><div><h3>" + item[1] + "</h3><p>" + item[2] + "</p><small>" + item[3] + "</small></div></article>";
  }).join("");
  const steps = [
    { title: "本人確認アプリをインストール", text: "お申し込み画面の案内に従い、AndroidまたはiPhoneに本人確認用アプリをインストールします。インストール後、案内に戻って手続きを進めてください。", art: "<div class=\"identity-app-visual\" aria-hidden=\"true\"><div class=\"identity-app-phone\"><span></span><i>本人確認</i><b>eKYC</b><em>✓</em><small>アプリを準備</small></div><div class=\"identity-store-badges\"><span>Android</span><span>iPhone</span></div></div>" },
    { title: "本人確認書類を選ぶ", text: "画面に表示された書類から、今回使用するものを選択します。書類の種類や必要な面は、申込画面の案内をご確認ください。", img: "ekyc-documents.jpg", alt: "本人確認に使用する書類の選択画面" },
    { title: "利用規約などに同意する", text: "MORIS CO., LTD.に代わり、GMOグローバルサイン株式会社が本人確認手続きを行います。利用規約とプライバシーポリシーを確認し、同意して次へ進みます。", img: "ekyc-terms.jpg", alt: "利用規約とプライバシーポリシーへの同意画面" },
    { title: "本人確認書類のICチップを読み取る", text: "スマートフォンの背面上部を本人確認書類に合わせ、画面の案内に沿ってICチップを読み取ります。読み取り中は端末を動かさずにお待ちください。", img: "ekyc-card-read.jpg", alt: "スマートフォンで本人確認書類のICチップを読み取る画面" },
    { title: "案内に沿って顔を撮影する", text: "画面のガイドに顔を合わせて撮影します。顔が明るくはっきり写るようにし、前髪や帽子などで影ができないようにしてください。", imgs: [["ekyc-face-capture.jpg", "顔撮影の案内画面"], ["ekyc-face-guide.jpg", "ガイドに顔を合わせて撮影する画面"]] },
    { title: "本人確認の完了を確認する", text: "本人確認が完了すると、結果がサービスへ送信され、完了画面が表示されます。お申し込み画面に戻り、残りの手続きを進めてください。", img: "ekyc-complete.jpg", alt: "本人確認が完了したことを知らせる画面" }
  ];
  const stepsMarkup = steps.map(function(step, i) {
    let visual = "";
    if (step.img) visual = "<figure><img src=\"assets/" + step.img + "\" alt=\"" + step.alt + "\" loading=\"lazy\"></figure>";
    else if (step.imgs) visual = "<div class=\"identity-step-images\">" + step.imgs.map(function(image) { return "<figure><img src=\"assets/" + image[0] + "\" alt=\"" + image[1] + "\" loading=\"lazy\"></figure>"; }).join("") + "</div>";
    else visual = step.art;
    return "<article class=\"identity-step\"><div class=\"identity-step-copy\"><span class=\"identity-step-number\">STEP 0" + (i + 1) + "</span><h3>" + step.title + "</h3><p>" + step.text + "</p></div>" + visual + "</article>";
  }).join("");
  return "<article class=\"identity-page\"><header class=\"identity-hero\"><div class=\"identity-hero-inner\"><span class=\"identity-eyebrow\">APPLICATION / IDENTITY CHECK</span><h1>本人確認</h1><p>お申し込みに必要な本人確認書類と、オンラインでの手続き方法をご案内します。</p><a href=\"#identity-flow\">本人確認の流れを見る <b aria-hidden=\"true\">↓</b></a></div><i class=\"identity-hero-orbit\" aria-hidden=\"true\"></i><i class=\"identity-hero-shape\" aria-hidden=\"true\"></i></header>" +
    "<div class=\"container identity-content\"><section class=\"identity-materials\"><div class=\"identity-section-heading\"><span class=\"identity-eyebrow\">BEFORE YOU START</span><h2>本人確認の前にご準備ください</h2><p>手続きをスムーズに進めるため、次の3点をご確認ください。</p></div><div class=\"identity-material-grid\">" + materials + "</div><div class=\"identity-doc-note\"><strong>ご利用いただける本人確認書類</strong><p>マイナンバーカード・運転免許証・在留カード・特別永住者証明書など、申込画面に表示される書類をご利用いただけます。書類に記載された氏名・住所・生年月日がお申し込み内容と一致していることをご確認ください。</p></div></section>" +
    "<section class=\"identity-flow\" id=\"identity-flow\"><div class=\"identity-section-heading\"><span class=\"identity-eyebrow\">ONLINE VERIFICATION</span><h2>本人確認の流れ</h2><p>アプリの準備から完了まで、画面の案内に沿ってお進みください。</p></div><figure class=\"identity-overview\"><img src=\"assets/ekyc-flow-overview.jpg\" alt=\"本人確認はICチップ読み取り、顔の撮影、本人確認の完了の順で進みます\" loading=\"lazy\"><figcaption>ICチップ読み取り → 顔の撮影 → 本人確認の完了</figcaption></figure><div class=\"identity-step-grid\">" + stepsMarkup + "</div></section>" +
    "<section class=\"identity-notes\"><span class=\"identity-eyebrow\">PLEASE CHECK</span><h2>撮影・読み取りのポイント</h2><div class=\"identity-note-list\"><p>本人確認書類の氏名・住所・生年月日と、お申し込み情報が一致していることをご確認ください。</p><p>ICチップの読み取りと顔の撮影は、明るい場所で行ってください。画面の案内が見えるよう、スマートフォンを安定させて操作してください。</p><p>顔撮影では、顔に髪が大きくかからないようにし、帽子・マスク・サングラスを外してください。</p></div><small>本人確認書類の種類や手順は、お申し込み内容によって異なる場合があります。実際の申込画面に表示される案内をご確認ください。</small></section>" +
    "<section class=\"identity-cta\"><span class=\"identity-eyebrow\">READY TO APPLY</span><h2>準備ができたら、お申し込みへ。</h2><p>本人確認書類とスマートフォンをご用意のうえ、画面の案内に沿ってお手続きください。</p><a data-route href=\"" + routeHref("/application/web/") + "\">お申し込みへ進む <b aria-hidden=\"true\">→</b></a></section></div></article>";
}

function usageFlowPage() {
  const makeSteps = (items, label) => items.map(([title, text, path], i) => `<article class="flow-poster-step"><div class="flow-poster-step-art"><span>STEP</span><strong>0${i + 1}</strong><i aria-hidden="true"></i></div><div class="flow-poster-step-copy"><span>${label}</span><h3>${title}</h3><p>${text}</p><a data-route href="${routeHref(path)}">詳しく見る <b aria-hidden="true">→</b></a></div></article>`).join("");
  const online = makeSteps([
    ["プランとSIMを決める", "希望するデータ容量や使い方に合わせてプランを選び、SIMカードまたはeSIMをお選びください。", "/plans/"],
    ["お申し込み情報を入力する", "画面の案内に沿って、契約者情報やご連絡先など必要な情報を入力します。", "/application/preparation/"],
    ["ご本人確認を行う", "お申し込み内容に応じた本人確認のお手続きを進めてください。確認方法や必要なものは、本人確認の案内をご確認ください。", "/application/identity-verification/"],
    ["SIMを受け取り、利用設定をする", "SIMカードは配送でお受け取りください。eSIMをお選びの場合は、案内に沿って端末へ設定し、利用を開始します。", "/plans/esim/"]
  ], "ONLINE APPLICATION");
  const store = makeSteps([
    ["取扱店舗を探す", "お近くの取扱店舗をお調べください。店舗によっては来店予約が必要ですが、予約なしでご案内できる店舗もあります。", "/stores/"],
    ["店舗で本人確認を行う", "来店後、スタッフの案内に沿って本人確認を行い、サービス内容や手続きについてご確認ください。", "/application/identity-verification/"],
    ["SIMを受け取り、設定する", "SIMカードを店頭で受け取り、必要に応じて初期設定の案内を受けてご利用を開始します。", "/application/store/"]
  ], "IN-STORE APPLICATION");
  const links = [["お申し込みについて", "方法や事前に確認する内容", "/application/preparation/"], ["SIMのお受け取りについて", "SIMカード・eSIMの利用開始", "/plans/sim-card/"], ["料金・プランについて", "プラン料金や変更方法", "/plans/detail/"]].map(([h, p, path], i) => `<a class="flow-faq-link" data-route href="${routeHref(path)}"><span>0${i + 1}</span><div><strong>${h}</strong><p>${p}</p></div><b aria-hidden="true">→</b></a>`).join("");
  return `<article class="usage-flow-page"><header class="usage-flow-hero"><div class="container usage-flow-hero-inner"><span class="usage-flow-eyebrow">OPEN SIM / START GUIDE</span><h1>ご利用の流れ</h1><h2>お申し込みから、ご利用開始まで。</h2><p>オンラインでも店舗でも、お申し込みいただけます。ご希望の方法に合わせて、手順をご確認ください。</p><div class="usage-flow-hero-art"><img src="assets/usage-flow-hero.png" alt="落ち着いた色合いの室内" fetchpriority="high"><div><span>START WITH OPEN SIM</span><strong>ひとつずつ、<br>あなたのペースで。</strong></div><i aria-hidden="true"></i></div></div><i class="usage-flow-geometry" aria-hidden="true"></i></header>
  <div class="container usage-flow-content"><nav class="usage-flow-choice"><a data-section-link href="#flow-online"><span>01</span><strong>オンラインで申し込む</strong><b>↓</b></a><a data-section-link href="#flow-store"><span>02</span><strong>店舗で申し込む</strong><b>↓</b></a></nav>
  <section class="usage-flow-section" id="flow-online"><div class="usage-flow-section-head"><span>01 / ONLINE</span><h2>オンラインで申し込む</h2><p>プランを選び、必要事項を入力してお申し込みください。</p></div><div class="flow-poster-list">${online}</div></section>
  <section class="usage-flow-section usage-flow-store-section" id="flow-store"><div class="usage-flow-section-head"><span>02 / IN STORE</span><h2>店舗で申し込む</h2><p>取扱店舗でスタッフに相談しながらお手続きいただけます。</p></div><div class="flow-poster-list">${store}</div></section>
  <section class="usage-flow-help"><span class="usage-flow-eyebrow">BEFORE YOU APPLY</span><h2>お申し込み前に確認したいこと</h2><p>手続きやお受け取り、料金について、関連ページもあわせてご確認ください。</p><div class="flow-faq-links">${links}</div><a class="usage-flow-all-faq" data-route href="${routeHref("/support/contact/")}">サポートに相談する <span aria-hidden="true">→</span></a></section>
  <section class="usage-flow-cta"><span class="usage-flow-eyebrow">START WITH OPEN SIM</span><h2>自分に合った方法で、OPEN SIMをはじめましょう。</h2><p>料金プランやお申し込み条件を確認してからお進みいただけます。</p><a data-route href="${routeHref("/application/web/")}">お申し込みへ進む <span aria-hidden="true">→</span></a></section></div></article>`;
}
function preparationPage() {
  const cards = [
    ["ID", "本人確認書類", "必須", "確認書類", "契約者ご本人の本人確認書類をご用意ください。利用可能な書類や必要な面・ページについては、「本人確認」ページをご確認ください。", "本人確認について", "/application/identity-verification/"],
    ["¥", "初期費用", "費用の確認", "お申し込み時に必要な費用", `<div class="prep-cost-line"><span>契約事務手数料</span><strong>3,300円</strong><small>税込</small></div><div class="prep-cost-line"><span>SIMカード発行手数料</span><strong>2,200円</strong><small>税込</small></div><p class="prep-card-note">端末代金：購入端末によって異なります。<br>送料：880円（発生する場合）。</p>`, "料金・プランを確認", "/plans/detail/"],
    ["MNP", "MNP予約番号等", "MNP利用時", "MNPで乗り換える場合", "MNP予約番号（10桁）、有効期限、乗り換え元の電話番号をご確認ください。", "MNPについて", "/plans/mnp-in/"],
    ["@", "メールアドレス", "会員登録・連絡用", "会員登録・連絡用", "会員登録およびご案内の受信に使用できるメールアドレスをご用意ください。登録したメールアドレスはお客様IDとして使用します。", "", ""],
    ["EID", "EID", "eSIM利用時", "eSIMを申し込む場合", "eSIMをお申し込みの場合は、端末のEID（32桁）をご確認ください。申込画面の案内に従って入力してください。", "EIDの確認方法", "/plans/esim/"],
    ["6", "クーポン・紹介コード", "利用する場合", "キャンペーンを利用する場合", "紹介コードを利用する場合は、申込時に入力が必要です。紹介者から6桁の紹介コードを事前にご確認ください。", "キャンペーン・紹介制度", "/application/web/"]
  ].map(([icon,title,tag,sub,body,link,path],i)=>`<article class="prep-card prep-card-${i+1}"><div class="prep-card-heading"><h3>${title}</h3></div><div class="prep-card-body">${body}</div>${link ? `<a class="prep-card-link" data-route href="${routeHref(path)}">${link} <b aria-hidden="true">→</b></a>` : ""}</article>`).join("");
  const checks = ["契約者情報・住所に誤りがないか","連絡先・メールアドレスが正しいか","選択したプラン・オプションに間違いがないか","初期費用・お支払い金額を確認したか","本人確認書類の必要な面・ページを用意したか"].map((text,i)=>`<li class="prep-check"><span>0${i+1}</span><strong>${text}</strong></li>`).join("");
  return `<article class="preparation-page">
  <div class="container prep-content"><section class="prep-materials"><div class="prep-section-heading"><span class="prep-eyebrow">BEFORE YOU APPLY</span><h2>お申し込み前に準備するもの</h2></div><div class="prep-card-grid">${cards}</div></section>
  <section class="prep-confirm"><span class="prep-eyebrow">FINAL CHECK</span><h2>お申し込み内容を確定する前にご確認ください。</h2><p>契約者情報、住所、連絡先、プラン、オプション、お支払い金額に誤りがないかご確認ください。本人確認書類は、必要な面・ページを含め、申込画面の案内に従ってご用意ください。</p><h3 class="prep-checklist-title">お申し込み前にご確認いただきたいこと</h3><ul class="prep-checklist">${checks}</ul></section>
  <section class="prep-delivery"><div class="prep-delivery-mark" aria-hidden="true">〒</div><div><span class="prep-eyebrow">SIM CARD DELIVERY</span><h2>SIMカードのお届け先について</h2><h3>本人確認書類と異なる住所への配送も可能です</h3><p>SIMカードは、本人確認書類に記載された住所とは異なる住所への配送も可能です。</p><div class="prep-delivery-alert"><strong>事前にご確認ください</strong><p>ただし、異なる住所への配送をご希望の場合は、<em>事前にオンライン本人確認を完了していただく必要があります。</em> 本人確認完了後、ご指定の住所へSIMカードを発送いたします。</p></div></div></section>
  <section class="prep-cta"><span class="prep-eyebrow">READY TO APPLY</span><h2>準備ができたら、お申し込みへ</h2><p>必要なものをご確認いただけましたら、WEBからお申し込みいただけます。</p><a data-route href="${routeHref("/application/web/")}">WEBでお申し込む <span aria-hidden="true">→</span></a></section></div></article>`;
}

