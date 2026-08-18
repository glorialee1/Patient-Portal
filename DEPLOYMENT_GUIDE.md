# 部署指南（給技術支援團隊）
## Patient Portal App — iAM Smart 使用者指南網站

本文件說明如何將本專案部署到貴機構自有的雲端環境。

---

## 0. 專案性質（請先閱讀）

這是一個**純靜態展示網頁**（Static Website）：

- ❌ 沒有資料庫（不需要 SQL Server / MySQL / MongoDB 等）
- ❌ 沒有後端動態邏輯、沒有表單提交、沒有登入系統
- ❌ 不是 ASP / ASP.NET / PHP 專案，**不需要 IIS 的 ASP.NET 執行環境**
- ✅ 內容為 1 個 HTML 頁面 + 1 張 Logo 圖片 + 3 份 PDF 檔案（繁中/英文/簡中使用者指南）
- ✅ 因此可部署到**任何**能提供靜態檔案（HTML/圖片/PDF）的空間，包括但不限於：
  - Cloudflare Pages（原生開發平台，見方案 B）
  - Azure Static Web Apps / Azure Blob Storage 靜態網站
  - AWS S3 + CloudFront
  - 貴機構現有的 IIS 或 Nginx / Apache 主機（見方案 A）
  - 現有仁安醫院網站主機的子路徑或子網域

請根據貴機構現有的雲端環境，選擇下方 **方案 A** 或 **方案 B** 其中一種即可，兩者效果完全相同，只是操作流程不同。

---

## 方案 A：純靜態檔案部署（推薦，最簡單、通用於任何雲端／主機）

適用對象：IIS、Nginx、Apache、Azure Static Web Apps、AWS S3、或任何現有 Web 主機。

### A-1. 取得靜態檔案

方式一：從 GitHub repo 取得原始碼後自行匯出（見附錄「重新產生靜態檔案」）。

方式二（最快）：直接使用專案內已匯出好的靜態檔案包：
```
/static-export/
├── index.html                              ← 網站首頁（唯一頁面）
├── static/
│   ├── style.css
│   └── images/
│       └── union_logo.png                  ← 仁安醫院 Logo
└── files/
    ├── patient-portal-iam-smart-user-manual-tc.pdf   ← 繁體中文使用者指南
    ├── patient-portal-iam-smart-user-manual-en.pdf   ← English User Manual
    └── patient-portal-iam-smart-user-manual-sc.pdf   ← 简体中文用户指南
```
此資料夾已包含在 GitHub repo 根目錄的 `static-export/` 內，也可下載打包好的 `static-export.zip`。

### A-2. 部署方式

**只需要把整個 `static-export/` 資料夾內容，原封不動上傳到您網站主機的根目錄（或子路徑）即可**，沒有任何建置（build）或安裝步驟。

範例（依貴機構環境選一種）：

<details>
<summary><b>IIS（Windows Server）</b></summary>

1. 在 IIS 管理員新增一個網站（或在現有網站下新增一個應用程式路徑，例如 `/patient-portal-manual`）
2. 將 `static-export/` 內所有檔案複製到該網站的實體路徑（Physical Path）
3. 確認 IIS 已啟用「靜態內容」功能（Static Content feature）— 這是 IIS 內建功能，無需安裝 ASP.NET
4. 確認 MIME Type 已包含 `.pdf`（IIS 預設已支援，一般不需額外設定）
5. 瀏覽 `http://您的網域/` 或 `http://您的網域/patient-portal-manual/` 測試
</details>

<details>
<summary><b>Nginx（Linux）</b></summary>

1. 將 `static-export/` 內所有檔案上傳至伺服器，例如 `/var/www/patient-portal-manual/`
2. 於 Nginx 設定檔加入（或新增一個 server block）：
```nginx
server {
    listen 80;
    server_name your-domain.example.com;
    root /var/www/patient-portal-manual;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```
3. 執行 `nginx -t` 測試設定，再 `systemctl reload nginx` 重新載入
</details>

<details>
<summary><b>Azure Static Web Apps / Blob Storage 靜態網站</b></summary>

1. 建立 Azure Static Web App，或於現有 Storage Account 啟用「靜態網站」功能
2. 將 `static-export/` 內所有檔案上傳（可用 Azure Portal 網頁介面上傳，或 `az storage blob upload-batch` 指令）
3. 設定首頁文件為 `index.html`
4. 取得 Azure 提供的網址即可對外存取
</details>

<details>
<summary><b>AWS S3 + CloudFront</b></summary>

1. 建立 S3 Bucket，啟用「Static website hosting」，Index document 設為 `index.html`
2. 將 `static-export/` 內所有檔案上傳至該 Bucket（保留資料夾結構）
3. （建議）於前方架設 CloudFront 作為 CDN 及 HTTPS 終端
4. 確認 Bucket Policy／CloudFront 設定允許公開讀取（GetObject）
</details>

### A-3. 部署後測試檢查清單
- [ ] 開啟首頁網址，確認頁面版面、Logo、圖片正常顯示
- [ ] 點擊「繁體中文」卡片，確認 PDF 於新分頁正確開啟
- [ ] 點擊「English」卡片，確認 PDF 於新分頁正確開啟
- [ ] 點擊「简体中文」卡片，確認 PDF 於新分頁正確開啟
- [ ] 使用手機瀏覽器開啟，確認版面正常（RWD）

---

## 方案 B：部署到 Cloudflare Pages（本專案原生開發平台）

本專案原始碼是以 **Hono + Cloudflare Workers/Pages** 架構開發（技術上等同方案 A 的靜態內容，只是透過 Cloudflare 的邊緣運算框架來提供服務，效能更佳、免費額度高）。若貴機構已有或願意使用 Cloudflare 帳號，建議採用此方案。

### B-1. 環境需求
- Node.js 18 或以上版本
- npm（隨 Node.js 附帶）
- 一個 Cloudflare 帳號（免費版即可）

### B-2. 部署步驟

```bash
# 1. Clone GitHub repo
git clone https://github.com/glorialee1/Patient-Portal.git
cd Patient-Portal

# 2. 安裝相依套件
npm install

# 3. 建置專案（產生 dist/ 資料夾）
npm run build

# 4. 登入 Cloudflare（會開啟瀏覽器要求授權，需要有 Cloudflare 帳號）
npx wrangler login

# 5. 建立 Cloudflare Pages 專案（僅第一次需要，專案名稱可自訂）
npx wrangler pages project create patient-portal-manual \
  --production-branch main

# 6. 部署
npx wrangler pages deploy dist --project-name patient-portal-manual
```

部署完成後，終端機會顯示一個 `*.pages.dev` 的網址，即為公開網址。

### B-3. 綁定自訂網域（選用）
若希望使用貴機構自己的網域（例如 `manual.union.org`）：
1. 登入 [Cloudflare Dashboard](https://dash.cloudflare.com/) → Workers & Pages → 選擇該專案
2. 進入「Custom domains」分頁 → Add a custom domain
3. 依畫面指示設定 DNS（若網域的 DNS 已由 Cloudflare 管理，會自動設定；否則需手動新增 CNAME 記錄）

### B-4. 之後更新內容的流程
```bash
git pull                       # 取得最新程式碼
npm install                    # 若有相依套件變更
npm run build                  # 重新建置
npx wrangler pages deploy dist --project-name patient-portal-manual
```

---

## 附錄：重新產生靜態檔案（僅在原始碼有更新時需要）

如果技術支援團隊修改了 `src/index.tsx` 內的頁面內容，需要重新產生方案 A 所需的靜態檔案：

```bash
# 1. 安裝相依套件並建置
npm install
npm run build

# 2. 啟動本機預覽伺服器
npx wrangler pages dev dist --port 3000 &

# 3. 等待伺服器啟動後，將渲染完成的 HTML 存成靜態檔案
sleep 3
mkdir -p static-export/static/images static-export/files
curl -s http://localhost:3000/ -o static-export/index.html
cp -r public/static/images/* static-export/static/images/
cp public/static/style.css static-export/static/
cp public/files/*.pdf static-export/files/

# 4. 關閉本機伺服器
pkill -f "wrangler pages dev"
```
產生的 `static-export/` 資料夾即可依方案 A 的方式部署。

---

## 附錄：如需修改 PDF 使用者指南內容

三語 PDF 並非手動製作，而是由 Python 腳本自動產生排版，方便日後修改文字內容：

```
pdf_gen/
├── content.py              ← 三語文字內容（繁中 TC / 英文 EN / 簡中 SC 三個字典）
├── manual_template.html    ← PDF 版面樣式範本
└── generate.py             ← 執行此腳本即可重新產生 3 份 PDF
```

修改步驟：
1. 編輯 `pdf_gen/content.py` 內對應語言的文字（例如聯絡電話、Email、步驟說明等）
2. 執行以下指令重新產生 PDF：
```bash
# 需要 Python 3 環境，並安裝相依套件（僅需安裝一次）
pip install weasyprint

cd pdf_gen
python3 generate.py
```
3. 產生的 PDF 會自動覆寫至 `public/files/`，重新執行方案 A 或方案 B 的部署步驟即可上線最新版本

---

## 聯絡窗口

如部署過程中遇到問題，可提供以下資訊協助排查：
- 使用的部署方案（A 或 B）
- 使用的雲端平台 / 主機類型
- 錯誤畫面截圖或錯誤訊息
- 瀏覽器 Console（開發人員工具）的錯誤紀錄

**GitHub Repository**: https://github.com/glorialee1/Patient-Portal
