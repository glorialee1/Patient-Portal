import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './public' }))
app.use('/files/*', serveStatic({ root: './public' }))

app.get('/', (c) => {
  const html = PAGE_HTML.replace('__CURRENT_YEAR__', String(new Date().getFullYear()))
  return c.html(html)
})

const PAGE_HTML = `<!doctype html>
<html lang="zh-Hant-HK">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>仁安醫院手機應用程式 使用者指南｜iAM Smart 會員登記及線上付款｜仁安醫院</title>
  <meta name="description" content="了解如何透過 iAM Smart 加入仁安醫院會員，並於仁安醫院手機應用程式使用急症門診線上付款功能。立即查閱帳單紀錄、預先取號及家庭成員使用指南（繁體中文、English、简体中文）。" />
  <link rel="icon" type="image/png" href="/static/images/union_logo.png" />

  <style>
    :root {
      --uh-green: #008085;
      --uh-green-dark: #00565a;
      --uh-green-deep: #043e3f;
      --uh-mint: #e6f4f3;
      --uh-mint-light: #f4faf9;
      --uh-gold: #b68b45;
      --text: #1f2a2a;
      --muted: #5f6f6f;
      --border: #d7e7e5;
      --white: #ffffff;
      --shadow: 0 16px 40px rgba(0, 80, 82, 0.14);
      --radius-lg: 28px;
      --radius-md: 18px;
      --radius-sm: 12px;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC",
        "Microsoft JhengHei", Arial, sans-serif;
      color: var(--text);
      background: var(--white);
      line-height: 1.65;
    }

    a { color: inherit; text-decoration: none; }
    img { max-width: 100%; display: block; }

    .uh-page { overflow: hidden; }

    .container {
      width: min(1120px, calc(100% - 40px));
      margin: 0 auto;
    }

    /* Top bar */
    .topbar {
      background: var(--uh-green-deep);
      color: rgba(255,255,255,0.88);
      font-size: 13.5px;
      padding: 8px 0;
    }
    .topbar .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .topbar a.home-link {
      color: rgba(255,255,255,0.88);
      font-weight: 600;
    }
    .topbar a.home-link:hover { color: #fff; }

    /* Site header */
    .site-header {
      padding: 16px 0;
      border-bottom: 1px solid var(--border);
      background: var(--white);
    }
    .site-header .container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand img { height: 42px; }
    .brand-divider {
      width: 1px;
      height: 30px;
      background: var(--border);
    }
    .brand-sub {
      font-size: 14px;
      color: var(--muted);
      font-weight: 600;
      letter-spacing: 0.02em;
    }
    .header-cta {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 999px;
      background: var(--uh-mint);
      color: var(--uh-green-dark);
      font-weight: 700;
      font-size: 14px;
      white-space: nowrap;
    }

    /* Hero */
    .hero {
      position: relative;
      padding: 48px 0 76px;
      background:
        radial-gradient(circle at 82% 18%, rgba(182, 139, 69, 0.14), transparent 32%),
        radial-gradient(circle at 8% 18%, rgba(0, 128, 133, 0.12), transparent 38%),
        linear-gradient(135deg, #f6fbfa 0%, #e6f4f3 100%);
    }

    .hero::after {
      content: "";
      position: absolute;
      left: -10%; right: -10%; bottom: -70px;
      height: 140px;
      background: var(--white);
      border-radius: 50% 50% 0 0;
      z-index: 0;
    }

    .hero-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 48px;
      align-items: center;
    }

    .breadcrumb {
      font-size: 14px;
      color: var(--muted);
      margin-bottom: 26px;
    }
    .breadcrumb span { margin: 0 6px; color: #9aabab; }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 14px;
      border-radius: 999px;
      background: rgba(0, 128, 133, 0.1);
      color: var(--uh-green);
      font-weight: 700;
      font-size: 15px;
      margin: 0 0 18px;
    }
    .eyebrow::before {
      content: "";
      width: 8px; height: 8px;
      border-radius: 999px;
      background: var(--uh-gold);
    }

    h1 {
      margin: 0;
      font-size: clamp(32px, 4.6vw, 52px);
      line-height: 1.2;
      letter-spacing: -0.02em;
      color: var(--uh-green-deep);
    }

    .lead {
      max-width: 640px;
      margin: 22px 0 0;
      font-size: 18px;
      color: #344747;
    }

    .cta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin-top: 32px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      padding: 12px 22px;
      border-radius: 999px;
      font-weight: 700;
      transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
      cursor: pointer;
      border: none;
      font-size: 15px;
    }
    .btn:hover { transform: translateY(-2px); }

    .btn-primary {
      background: var(--uh-green);
      color: var(--white);
      box-shadow: 0 10px 24px rgba(0, 128, 133, 0.26);
    }
    .btn-primary:hover { background: var(--uh-green-dark); }

    .btn-secondary {
      background: var(--white);
      color: var(--uh-green);
      border: 1px solid var(--border);
    }

    /* Phone visual */
    .phone-wrap { display: flex; justify-content: center; }

    .phone {
      width: min(320px, 80vw);
      border-radius: 42px;
      padding: 14px;
      background: #072e2e;
      box-shadow: 0 28px 60px rgba(0, 50, 52, 0.3);
      transform: rotate(3deg);
    }

    .phone-screen {
      min-height: 560px;
      border-radius: 32px;
      padding: 24px 18px;
      background: linear-gradient(180deg, #ffffff 0%, #f0f9f8 100%);
      overflow: hidden;
    }

    .phone-screen-photo {
      padding: 0;
      height: 560px;
      min-height: 0;
      display: flex;
    }
    .phone-screen-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      border-radius: 32px;
    }

    .phone-top {
      width: 92px; height: 6px;
      border-radius: 999px;
      background: #dbe8e6;
      margin: 0 auto 20px;
    }

    .app-title-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 18px;
    }
    .app-title-row img { height: 26px; }
    .app-title {
      font-weight: 800;
      color: var(--uh-green-deep);
      font-size: 18px;
    }

    .screen-card {
      padding: 16px;
      border-radius: 18px;
      background: var(--white);
      box-shadow: 0 10px 28px rgba(0, 80, 82, 0.09);
      margin-bottom: 12px;
      border: 1px solid #edf5f4;
    }
    .screen-card.highlight {
      background: linear-gradient(135deg, var(--uh-green), #00a7a0);
      color: var(--white);
    }
    .screen-card small { display: block; color: inherit; opacity: 0.78; margin-bottom: 4px; }
    .screen-card strong { display: block; font-size: 16.5px; }

    .mock-btn {
      display: block;
      margin-top: 12px;
      padding: 10px 12px;
      border-radius: 999px;
      background: var(--white);
      color: var(--uh-green);
      font-weight: 800;
      text-align: center;
      font-size: 14px;
    }

    /* Sections */
    section { position: relative; z-index: 2; }
    .section { padding: 72px 0; }
    .section.alt { background: var(--uh-mint-light); }

    .section-head { max-width: 760px; margin-bottom: 34px; }
    .section-label {
      color: var(--uh-green);
      font-weight: 800;
      letter-spacing: 0.02em;
      margin-bottom: 8px;
      text-transform: uppercase;
      font-size: 14px;
    }

    h2 {
      margin: 0;
      font-size: clamp(26px, 3.6vw, 38px);
      line-height: 1.28;
      color: var(--uh-green-deep);
    }

    .section-desc { margin-top: 14px; color: var(--muted); font-size: 17px; }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
    }

    .feature-card, .step-card, .manual-card, .notice-card {
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      box-shadow: 0 12px 28px rgba(0, 70, 70, 0.06);
    }

    .feature-card { padding: 24px; }

    .icon {
      width: 46px; height: 46px;
      display: grid; place-items: center;
      border-radius: 14px;
      background: var(--uh-mint);
      color: var(--uh-green);
      font-size: 22px;
      margin-bottom: 16px;
    }

    .feature-card h3, .step-card h3, .manual-card h3 {
      margin: 0 0 8px;
      color: var(--uh-green-deep);
      font-size: 19px;
    }
    .feature-card p, .step-card p, .manual-card p {
      margin: 0; color: var(--muted);
    }

    /* Usage conditions */
    .condition-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 18px;
      margin-top: 30px;
    }
    .condition-card {
      border-radius: var(--radius-md);
      padding: 22px 26px;
      border: 1px solid var(--border);
    }
    .condition-card.positive {
      background: #eef8f3;
      border-color: #bfe3cf;
    }
    .condition-card.negative {
      background: #fdf1ef;
      border-color: #f2c9c2;
    }
    .condition-title {
      font-weight: 800;
      font-size: 16px;
      margin-bottom: 12px;
      color: var(--uh-green-deep);
    }
    .condition-card.negative .condition-title { color: #a13c2e; }
    .condition-card ul { margin: 0; padding-left: 20px; color: var(--text); }
    .condition-card li { margin-bottom: 6px; }
    .condition-footnote {
      margin: 16px 0 0;
      font-size: 13.5px;
      color: var(--muted);
    }

    /* QR download panel */
    .qr-panel {
      margin-top: 40px;
      padding: 32px;
      border-radius: var(--radius-lg);
      background: linear-gradient(135deg, var(--uh-mint), #f4faf9);
      border: 1px solid var(--border);
      text-align: center;
    }
    .qr-panel-title {
      font-weight: 800;
      font-size: 20px;
      color: var(--uh-green-deep);
      margin-bottom: 20px;
    }
    .qr-panel-row {
      display: flex;
      justify-content: center;
      gap: 32px;
      flex-wrap: wrap;
      margin-bottom: 22px;
    }
    .qr-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .qr-item img {
      width: 140px;
      height: 140px;
      background: var(--white);
      padding: 10px;
      border-radius: 16px;
      border: 1px solid var(--border);
    }
    .qr-item-label {
      font-weight: 700;
      color: var(--uh-green-dark);
      padding: 4px 14px;
      border-radius: 999px;
      background: var(--white);
      border: 1px solid var(--border);
      font-size: 13.5px;
    }

    /* Steps */
    .steps {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 16px;
      counter-reset: step;
    }
    .step-card {
      position: relative;
      padding: 24px 18px;
      overflow: hidden;
    }
    .step-card::before {
      counter-increment: step;
      content: counter(step);
      display: grid; place-items: center;
      width: 36px; height: 36px;
      border-radius: 50%;
      background: var(--uh-green);
      color: var(--white);
      font-weight: 800;
      margin-bottom: 16px;
    }

    /* Manuals */
    .manual-groups {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
    }
    .manual-group {
      padding: 28px;
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      box-shadow: 0 12px 28px rgba(0, 70, 70, 0.06);
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }
    .manual-group:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow);
      border-color: rgba(0, 128, 133, 0.35);
    }
    .manual-group-icon {
      width: 46px; height: 46px;
      display: grid; place-items: center;
      border-radius: 14px;
      background: var(--uh-mint);
      font-size: 22px;
      margin-bottom: 16px;
    }
    .manual-group h3 {
      margin: 0 0 8px;
      color: var(--uh-green-deep);
      font-size: 19px;
    }
    .manual-group p {
      margin: 0 0 20px;
      color: var(--muted);
      min-height: 66px;
    }
    .manual-lang-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .lang-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--uh-mint);
      color: var(--uh-green-dark);
      font-weight: 700;
      font-size: 14px;
      border: 1px solid transparent;
      transition: background 0.2s ease, color 0.2s ease;
    }
    a.lang-btn:hover {
      background: var(--uh-green);
      color: var(--white);
    }
    .lang-btn.is-disabled {
      background: #f1f4f4;
      color: #a7b3b3;
      cursor: default;
    }

    /* Download App */
    .app-store-row {
      display: flex;
      gap: 14px;
      margin-top: 26px;
      flex-wrap: wrap;
    }
    .app-store-row a img { height: 44px; }

    /* FAQ */
    .faq-list { display: grid; gap: 12px; max-width: 880px; }
    details {
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 18px 22px;
    }
    summary { cursor: pointer; font-weight: 800; color: var(--uh-green-deep); }
    details p { margin: 12px 0 0; color: var(--muted); }

    .notice-card {
      margin-top: 26px;
      padding: 18px 22px;
      color: var(--muted);
      background: #fffaf1;
      border-color: #ead8b6;
    }

    /* Footer */
    .site-footer {
      background: var(--uh-green-deep);
      color: rgba(255,255,255,0.78);
      padding: 46px 0 26px;
      font-size: 14px;
    }
    .site-footer .container {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 24px;
    }
    .site-footer .foot-brand {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      background: #ffffff;
      padding: 8px 16px;
      border-radius: 12px;
      margin-bottom: 14px;
    }
    .site-footer .foot-brand img {
      height: 28px;
    }
    .site-footer .foot-col a {
      display: block;
      margin-bottom: 8px;
      color: rgba(255,255,255,0.78);
    }
    .site-footer .foot-col a:hover { color: #fff; }
    .site-footer .foot-bottom {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.14);
      font-size: 13px;
      color: rgba(255,255,255,0.55);
    }

    @media (max-width: 980px) {
      .hero-grid { grid-template-columns: 1fr; }
      .phone-wrap { order: -1; }
      .phone { transform: none; }
      .feature-grid { grid-template-columns: repeat(2, 1fr); }
      .steps { grid-template-columns: repeat(2, 1fr); }
      .manual-groups { grid-template-columns: 1fr; }
      .condition-grid { grid-template-columns: 1fr; }
      .site-header .brand-sub { display: none; }
    }

    @media (max-width: 560px) {
      .container { width: min(100% - 28px, 1120px); }
      .hero { padding-top: 24px; }
      .section { padding: 54px 0; }
      .feature-grid, .steps { grid-template-columns: 1fr; }
      .btn { width: 100%; }
      .phone-screen { min-height: 480px; }
      .phone-screen-photo { height: 480px; }
      .header-cta { display: none; }
      .topbar .container { justify-content: center; text-align: center; }
      .qr-panel { padding: 24px 18px; }
      .qr-panel-row { gap: 20px; }
      .qr-item img { width: 110px; height: 110px; }
    }
  </style>
</head>

<body>
  <main class="uh-page">

    <div class="topbar">
      <div class="container">
        <span>仁安醫院 Union Hospital · 服務查詢熱線：2608 3388</span>
        <a class="home-link" href="https://www.union.org/tc/" target="_blank" rel="noopener noreferrer">返回仁安醫院主網站 ↗</a>
      </div>
    </div>

    <header class="site-header">
      <div class="container">
        <div class="brand">
          <img src="/static/images/union_logo.png" alt="仁安醫院 Union Hospital Logo" />
          <div class="brand-divider"></div>
          <span class="brand-sub">仁安醫院手機應用程式</span>
        </div>
        <a class="header-cta" href="#manuals">
          <span>📄</span> 查看使用者指南
        </a>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <nav class="breadcrumb" aria-label="Breadcrumb">
            首頁 <span>/</span> 手機應用程式 <span>/</span> 仁安醫院手機應用程式 使用者指南
          </nav>

          <p class="eyebrow">仁安醫院手機應用程式 新功能</p>

          <h1>透過 iAM Smart 加入仁安醫院會員</h1>

          <p class="lead">
            客人可透過 iAM Smart「智方便」完成身份認證並加入仁安醫院會員。
            當使用急症門診服務時，可於仁安醫院手機應用程式內線上支付該次診症費用，
            有助減少現場排隊及等候時間。
          </p>

          <div class="cta-row">
            <a class="btn btn-primary" href="#manuals">查看使用者指南</a>
            <a class="btn btn-secondary" href="https://www.union.org/tc/union-hospital-apps" target="_blank" rel="noopener noreferrer">
              了解手機應用程式
            </a>
          </div>
        </div>

        <div class="phone-wrap">
          <div class="phone">
            <div class="phone-screen phone-screen-photo">
              <img src="/static/images/app-login-screen.jpg" alt="仁安醫院手機應用程式登入畫面截圖" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div class="section-label">新功能焦點</div>
          <h2>更方便快捷的會員登記及付款體驗</h2>
          <p class="section-desc">
            透過仁安醫院手機應用程式，客人可使用 iAM Smart「智方便」完成身份認證，
            並於指定服務使用線上付款功能。
          </p>
        </div>

        <div class="feature-grid">
          <article class="feature-card">
            <div class="icon">✓</div>
            <h3>安全身份認證</h3>
            <p>透過 iAM Smart「智方便」進行身份驗證，流程更方便快捷。</p>
          </article>

          <article class="feature-card">
            <div class="icon">👤</div>
            <h3>快速加入會員</h3>
            <p>於 App 內按指示完成仁安醫院會員登記，減少重複輸入資料。</p>
          </article>

          <article class="feature-card">
            <div class="icon">💳</div>
            <h3>線上支付</h3>
            <p>使用急症門診服務後，可透過 App 支付該次診症相關費用<sup>＊</sup>。</p>
          </article>

          <article class="feature-card">
            <div class="icon">⏱</div>
            <h3>縮短等候時間</h3>
            <p>完成線上付款後，可減少於櫃檯輪候付款的時間。</p>
          </article>
        </div>

        <div class="condition-grid">
          <div class="condition-card positive">
            <div class="condition-title">✓ 使用條件</div>
            <ul>
              <li>以智方便登記成為仁安醫院會員</li>
              <li>賬單為港幣 $5,000 或以下</li>
              <li>非醫療券／保險簽單</li>
            </ul>
          </div>
          <div class="condition-card negative">
            <div class="condition-title">✋ 不適用情況</div>
            <ul>
              <li>非以智方便登記成為仁安醫院會員</li>
              <li>賬單為港幣 $5,001 以上</li>
              <li>需以醫療券或其他扣賬方式支付</li>
            </ul>
          </div>
        </div>
        <p class="condition-footnote">＊線上支付功能目前僅適用於急症門診港幣 $5,000 元或以下的診症費用。需要使用醫療券餘額／保險申領或扣帳的客人，請至等候繳費櫃檯叫號繳費。</p>
      </div>
    </section>

    <!-- Steps -->
    <section class="section alt">
      <div class="container">
        <div class="section-head">
          <div class="section-label">如何使用</div>
          <h2>簡單幾步即可開始</h2>
          <p class="section-desc">
            請先確保已安裝仁安醫院手機應用程式，並已登記 iAM Smart「智方便」帳戶。
          </p>
        </div>

        <div class="steps">
          <article class="step-card">
            <h3>開啟 App</h3>
            <p>下載或開啟仁安醫院手機應用程式。</p>
          </article>

          <article class="step-card">
            <h3>身份認證</h3>
            <p>選擇以 iAM Smart「智方便」驗證身份。</p>
          </article>

          <article class="step-card">
            <h3>加入會員</h3>
            <p>按 App 內指示完成仁安醫院會員登記。</p>
          </article>

          <article class="step-card">
            <h3>使用服務</h3>
            <p>於急症門診服務使用相關功能。</p>
          </article>

          <article class="step-card">
            <h3>線上付款</h3>
            <p>收到付款提示後，於 App 內完成該次診症費用付款。</p>
          </article>
        </div>

        <div class="qr-panel">
          <div class="qr-panel-title">立即掃瞄二維碼下載體驗</div>
          <div class="qr-panel-row">
            <div class="qr-item">
              <img src="/static/images/qr-ios.png" alt="下載 iOS 版仁安醫院 App 二維碼" />
              <span class="qr-item-label">iOS 系統</span>
            </div>
            <div class="qr-item">
              <img src="/static/images/qr-android.png" alt="下載 Android 版仁安醫院 App 二維碼" />
              <span class="qr-item-label">Android 系統</span>
            </div>
          </div>
          <div class="app-store-row">
            <a href="https://apps.apple.com/hk/app/union-hospital-%E4%BB%81%E5%AE%89%E9%86%AB%E9%99%A2/id1290033697" target="_blank" rel="noopener noreferrer"><img src="/static/images/appstore-badge.svg" alt="Download on the App Store" /></a>
            <a href="https://play.google.com/store/apps/details?id=org.unionhospital.uh&hl=zh_HK" target="_blank" rel="noopener noreferrer"><img src="/static/images/googleplay-badge.svg" alt="GET IT ON Google Play" /></a>
          </div>
        </div>
      </div>
    </section>

    <!-- Manuals -->
    <section class="section" id="manuals">
      <div class="container">
        <div class="section-head">
          <div class="section-label">User Manual</div>
          <h2>選擇功能及語言開啟使用者指南</h2>
          <p class="section-desc">
            仁安醫院手機應用程式使用者指南分為三大功能，請選擇合適的語言版本查閱詳細操作步驟。
          </p>
        </div>

        <div class="manual-groups">
          <article class="manual-group">
            <div class="manual-group-icon">🧾</div>
            <h3>帳單紀錄使用指南</h3>
            <p>查看及支付線上掛號帳單，並瀏覽已繳費的歷史紀錄。</p>
            <div class="manual-lang-row">
              <a class="lang-btn" href="/files/manuals/billing-record-guide-tc.pdf" target="_blank" rel="noopener noreferrer">繁體中文</a>
              <span class="lang-btn is-disabled" title="敬請期待">English</span>
              <span class="lang-btn is-disabled" title="敬請期待">简体中文</span>
            </div>
          </article>

          <article class="manual-group">
            <div class="manual-group-icon">🎫</div>
            <h3>預先取號使用指南</h3>
            <p>了解如何以 iAM Smart 會員身份，為自己或家人預先進行急症門診線上取號。</p>
            <div class="manual-lang-row">
              <a class="lang-btn" href="/files/manuals/pre-registration-guide-tc.pdf" target="_blank" rel="noopener noreferrer">繁體中文</a>
              <span class="lang-btn is-disabled" title="敬請期待">English</span>
              <span class="lang-btn is-disabled" title="敬請期待">简体中文</span>
            </div>
          </article>

          <article class="manual-group">
            <div class="manual-group-icon">👪</div>
            <h3>家庭成員使用指南</h3>
            <p>學習如何在 App 內新增家庭成員，並為已綁定家人使用取號及線上付款服務。</p>
            <div class="manual-lang-row">
              <a class="lang-btn" href="/files/manuals/family-members-guide-tc.pdf" target="_blank" rel="noopener noreferrer">繁體中文</a>
              <span class="lang-btn is-disabled" title="敬請期待">English</span>
              <span class="lang-btn is-disabled" title="敬請期待">简体中文</span>
            </div>
          </article>
        </div>

        <div class="notice-card">
          備註：English／简体中文版本使用指南即將推出。實際服務範圍、付款安排及功能顯示以仁安醫院手機應用程式及仁安醫院最新公布為準。
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section alt">
      <div class="container">
        <div class="section-head">
          <div class="section-label">常見問題</div>
          <h2>使用前請留意</h2>
        </div>

        <div class="faq-list">
          <details>
            <summary>我是否需要先登記 iAM Smart「智方便」？</summary>
            <p>是。客人需先擁有有效的 iAM Smart「智方便」帳戶，方可透過 App 進行相關身份認證流程。</p>
          </details>

          <details>
            <summary>線上付款是否適用於所有服務？</summary>
            <p>線上支付功能目前僅適用於急症門診港幣 $5,000 元或以下的診症費用。需要使用醫療券餘額／保險申領或扣帳的客人，請至等候繳費櫃檯叫號繳費。</p>
          </details>

          <details>
            <summary>完成付款後可以查閱紀錄嗎？</summary>
            <p>客人可於仁安醫院手機應用程式內按相關指示查閱付款狀態或紀錄，實際顯示以 App 功能為準。</p>
          </details>

          <details>
            <summary>如尚未登記 iAM Smart「智方便」，應如何開始？</summary>
            <p>客人可於 Google Play 或 App Store 下載「智方便」應用程式，並按指示完成登記，登記成功後即可於仁安醫院手機應用程式內使用相關功能。</p>
          </details>

          <details>
            <summary>「家庭成員」功能可以做什麼？</summary>
            <p>透過會員帳戶，您可於 App 內新增／移除家庭成員，並為已綁定的家人使用線上急症門診取號服務，以及為其門診帳單進行線上付款。線上付款功能僅支援通過 iAM Smart「智方便」綁定登入的會員用戶。</p>
          </details>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container">
        <div class="foot-col" style="flex: 1 1 260px;">
          <div class="foot-brand">
            <img src="/static/images/union_logo.png" alt="仁安醫院 Union Hospital" />
          </div>
          <p style="max-width: 320px; color: rgba(255,255,255,0.65);">
            仁安醫院 Union Hospital｜為您提供全面優質的醫療服務。
          </p>
        </div>
        <div class="foot-col">
          <a href="https://www.union.org/tc/" target="_blank" rel="noopener noreferrer">仁安醫院主網站</a>
          <a href="https://www.union.org/tc/union-hospital-apps" target="_blank" rel="noopener noreferrer">手機應用程式</a>
          <a href="#manuals">手機應用程式使用者指南</a>
        </div>
        <div class="foot-col">
          <a href="tel:26083388">查詢熱線：2608 3388</a>
          <a href="mailto:enquiry@union.org">enquiry@union.org</a>
        </div>
      </div>
      <div class="container foot-bottom">
        © __CURRENT_YEAR__ Union Hospital 仁安醫院. All rights reserved. 本頁面內容僅供參考，實際服務及功能以仁安醫院手機應用程式及仁安醫院最新公布為準。
      </div>
    </footer>

  </main>
</body>
</html>`

export default app
