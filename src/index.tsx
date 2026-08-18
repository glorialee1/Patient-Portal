import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './public' }))
app.use('/files/*', serveStatic({ root: './public' }))

app.get('/', (c) => {
  return c.html(PAGE_HTML)
})

const PAGE_HTML = `<!doctype html>
<html lang="zh-Hant-HK">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Patient Portal App 使用者指南｜iAM Smart 會員登記及線上付款｜仁安醫院</title>
  <meta name="description" content="了解如何透過 iAM Smart 加入仁安醫院會員，並於 Patient Portal App 使用急診門診線上付款功能。立即查閱繁體中文、English、简体中文使用者指南。" />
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
    .manual-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
    }
    .manual-card {
      display: block;
      padding: 28px;
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }
    .manual-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow);
      border-color: rgba(0, 128, 133, 0.35);
    }
    .manual-lang {
      display: inline-flex;
      padding: 5px 12px;
      border-radius: 999px;
      background: var(--uh-mint);
      color: var(--uh-green-dark);
      font-weight: 800;
      font-size: 14px;
      margin-bottom: 18px;
    }
    .manual-action {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 22px;
      color: var(--uh-green);
      font-weight: 800;
    }
    .manual-action::after { content: "\\2197"; font-size: 16px; }
    .manual-meta { margin-top: 10px; color: #839393; font-size: 14px; }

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
      .manual-grid { grid-template-columns: 1fr; }
      .site-header .brand-sub { display: none; }
    }

    @media (max-width: 560px) {
      .container { width: min(100% - 28px, 1120px); }
      .hero { padding-top: 24px; }
      .section { padding: 54px 0; }
      .feature-grid, .steps { grid-template-columns: 1fr; }
      .btn { width: 100%; }
      .phone-screen { min-height: 480px; }
      .header-cta { display: none; }
      .topbar .container { justify-content: center; text-align: center; }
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
          <span class="brand-sub">Patient Portal App</span>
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
            首頁 <span>/</span> 手機應用程式 <span>/</span> Patient Portal App 使用者指南
          </nav>

          <p class="eyebrow">Patient Portal App 新功能</p>

          <h1>透過 iAM Smart 加入仁安醫院會員</h1>

          <p class="lead">
            客人可透過 iAM Smart「智方便」完成身份認證並加入仁安醫院會員。
            當使用急診門診服務時，可於 Patient Portal App 內線上支付該次診症費用，
            有助減少現場排隊及等候時間。
          </p>

          <div class="cta-row">
            <a class="btn btn-primary" href="#manuals">查看使用者指南</a>
            <a class="btn btn-secondary" href="https://www.union.org/tc/union-hospital-apps" target="_blank" rel="noopener noreferrer">
              了解手機應用程式
            </a>
          </div>
        </div>

        <div class="phone-wrap" aria-hidden="true">
          <div class="phone">
            <div class="phone-screen">
              <div class="phone-top"></div>
              <div class="app-title-row">
                <img src="/static/images/union_logo.png" alt="" />
                <div class="app-title">Patient Portal</div>
              </div>

              <div class="screen-card highlight">
                <small>新功能</small>
                <strong>iAM Smart 會員登記</strong>
                <span class="mock-btn">立即開始</span>
              </div>

              <div class="screen-card">
                <small>線上支付</small>
                <strong>急診門診診症費用</strong>
              </div>

              <div class="screen-card">
                <small>狀態</small>
                <strong>付款確認及紀錄</strong>
              </div>

              <div class="screen-card">
                <small>User Manual</small>
                <strong>繁體中文 / English / 简体中文</strong>
              </div>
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
            透過 Patient Portal App，客人可使用 iAM Smart「智方便」完成身份認證，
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
            <p>使用急診門診服務後，可透過 App 支付該次診症相關費用。</p>
          </article>

          <article class="feature-card">
            <div class="icon">⏱</div>
            <h3>縮短等候時間</h3>
            <p>完成線上付款後，可減少於櫃檯輪候付款的時間。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Steps -->
    <section class="section alt">
      <div class="container">
        <div class="section-head">
          <div class="section-label">如何使用</div>
          <h2>簡單幾步即可開始</h2>
          <p class="section-desc">
            請先確保已安裝 Patient Portal App，並已登記 iAM Smart「智方便」帳戶。
          </p>
        </div>

        <div class="steps">
          <article class="step-card">
            <h3>開啟 App</h3>
            <p>下載或開啟 Patient Portal App。</p>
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
            <p>於急診門診服務使用相關功能。</p>
          </article>

          <article class="step-card">
            <h3>線上付款</h3>
            <p>收到付款提示後，於 App 內完成該次診症費用付款。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Manuals -->
    <section class="section" id="manuals">
      <div class="container">
        <div class="section-head">
          <div class="section-label">User Manual</div>
          <h2>選擇語言開啟使用者指南</h2>
          <p class="section-desc">
            請選擇合適的語言版本，查看如何透過 iAM Smart 加入仁安醫院會員及使用線上付款功能。
          </p>
        </div>

        <div class="manual-grid">
          <a
            class="manual-card"
            href="/files/patient-portal-iam-smart-user-manual-tc.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="開啟繁體中文使用者指南 PDF"
          >
            <span class="manual-lang">繁體中文</span>
            <h3>使用者指南</h3>
            <p>適合繁體中文用戶閱讀。</p>
            <div class="manual-action">開啟 PDF</div>
            <div class="manual-meta">PDF｜新視窗開啟</div>
          </a>

          <a
            class="manual-card"
            href="/files/patient-portal-iam-smart-user-manual-en.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open English User Manual PDF"
          >
            <span class="manual-lang">English</span>
            <h3>User Manual</h3>
            <p>For English users.</p>
            <div class="manual-action">Open PDF</div>
            <div class="manual-meta">PDF｜Opens in a new tab</div>
          </a>

          <a
            class="manual-card"
            href="/files/patient-portal-iam-smart-user-manual-sc.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开简体中文用户指南 PDF"
          >
            <span class="manual-lang">简体中文</span>
            <h3>用户指南</h3>
            <p>适合简体中文用户阅读。</p>
            <div class="manual-action">打开 PDF</div>
            <div class="manual-meta">PDF｜于新视窗开启</div>
          </a>
        </div>

        <div class="notice-card">
          備註：實際服務範圍、付款安排及功能顯示以 Patient Portal App 及仁安醫院最新公布為準。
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
            <p>線上付款功能適用範圍以 Patient Portal App 顯示及仁安醫院最新公布為準。</p>
          </details>

          <details>
            <summary>完成付款後可以查閱紀錄嗎？</summary>
            <p>客人可於 Patient Portal App 內按相關指示查閱付款狀態或紀錄，實際顯示以 App 功能為準。</p>
          </details>

          <details>
            <summary>如尚未登記 iAM Smart「智方便」，應如何開始？</summary>
            <p>客人可於 Google Play 或 App Store 下載「智方便」應用程式，並按指示完成登記，登記成功後即可於 Patient Portal App 內使用相關功能。</p>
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
          <a href="#manuals">Patient Portal User Manual</a>
        </div>
        <div class="foot-col">
          <a href="tel:26083388">查詢熱線：2608 3388</a>
          <a href="mailto:enquiry@union.org">enquiry@union.org</a>
        </div>
      </div>
      <div class="container foot-bottom">
        © ${new Date().getFullYear()} Union Hospital 仁安醫院. All rights reserved. 本頁面內容僅供參考，實際服務及功能以 Patient Portal App 及仁安醫院最新公布為準。
      </div>
    </footer>

  </main>
</body>
</html>`

export default app
