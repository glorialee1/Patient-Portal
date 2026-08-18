# Patient Portal App 使用者指南｜仁安醫院 Union Hospital

> 📦 **要部署到貴機構自有的雲端環境嗎？** 請交給技術支援團隊參考 [`DEPLOYMENT_GUIDE.md`](./DEPLOYMENT_GUIDE.md)（內含純靜態部署 / Cloudflare Pages 兩種方案，附 IIS、Nginx、Azure、AWS 操作步驟）。已渲染好的純靜態檔案在 [`static-export/`](./static-export/) 資料夾，可直接上傳部署，無需任何建置步驟。

## Project Overview
- **Name**: Patient Portal App iAM Smart 使用者指南網站
- **Goal**: 為仁安醫院 Patient Portal App 即將上線的新功能（透過 iAM Smart「智方便」加入會員 + 急診門診線上付款）建立一個獨立的介紹及使用者指南下載頁面，讓客人可依語言選擇下載對應的 PDF User Manual。
- **Features**:
  - 仿照仁安醫院官方網站（union.org）視覺風格設計（主色 `#008085` 青綠色 + 金色點綴），並沿用官方 Logo
  - Hero 區塊介紹新功能重點（iAM Smart 身份認證、快速加入會員、線上支付、縮短等候時間）
  - 「新功能焦點」與「如何使用」步驟說明區塊
  - **User Manual 下載區**：三個語言卡片（繁體中文 / English / 简体中文），點擊即在新分頁開啟對應語言的 PDF 使用者指南
  - FAQ 常見問題區塊
  - 完整 RWD（Responsive Web Design），支援桌面與手機瀏覽

## URLs
- **本機開發**: http://localhost:3000
- **正式網址**: _（尚未部署，待用戶確認部署方式後補上）_

## 功能入口 / Endpoints
| 路徑 | 說明 |
|---|---|
| `/` | 主頁面（含新功能介紹、使用步驟、User Manual 下載區、FAQ） |
| `/static/images/union_logo.png` | 仁安醫院官方 Logo（靜態資源） |
| `/static/style.css` | 樣式檔（保留，主要樣式已內嵌於首頁 HTML） |
| `/files/patient-portal-iam-smart-user-manual-tc.pdf` | 繁體中文使用者指南 PDF |
| `/files/patient-portal-iam-smart-user-manual-en.pdf` | English User Manual PDF |
| `/files/patient-portal-iam-smart-user-manual-sc.pdf` | 简体中文用户指南 PDF |

## Data Architecture
- **純靜態網頁**：無資料庫需求，所有內容為靜態 HTML/CSS，PDF 檔案存放於 `public/files/`，透過 Hono `serveStatic` 於 Cloudflare Workers 邊緣節點提供服務。
- **Storage**: 不需 D1 / KV / R2，所有素材皆為建置時期（build-time）靜態檔案。
- **PDF 產生方式**：`pdf_gen/` 目錄內含 Python + WeasyPrint 腳本（`generate.py` + `content.py` + `manual_template.html`），可重新產生三語 PDF（非執行期程式碼，不影響 Cloudflare Workers 執行環境）。

## User Manual 內容大綱（三語一致）
1. 功能簡介
2. 使用前準備（App 版本、iAM Smart 帳戶、網絡連線）
3. 以 iAM Smart 加入仁安醫院會員（4 步驟）
4. 急診門診診症費用線上付款（4 步驟）
5. 常見問題 FAQ
6. 聯絡我們 / 關於 iAM Smart「智方便」

## User Guide（一般使用者）
1. 開啟本網站首頁，瀏覽新功能重點與使用步驟說明。
2. 捲動至「選擇語言開啟使用者指南」（User Manual）區塊。
3. 點擊對應語言卡片（繁體中文 / English / 简体中文），PDF 將於新分頁開啟，可直接閱讀或下載。

## 重新產生 PDF（如需更新內容）
```bash
cd /home/user/webapp/pdf_gen
python3 generate.py
# 產生的 PDF 會覆寫至 ../public/files/
```
修改內容請編輯 `pdf_gen/content.py`（三語文字內容）或 `pdf_gen/manual_template.html`（版面樣式）。

## Deployment
- **Platform**: Cloudflare Pages（尚未部署）
- **Status**: 🟡 本機沙盒開發完成，待確認部署方式
- **Tech Stack**: Hono + TypeScript + Vite + Cloudflare Workers（純前端展示頁，無後端邏輯）
- **Last Updated**: 2026-08-18

## 尚未實作 / 待確認事項
- 尚未部署至 Cloudflare Pages 正式環境（待與使用者確認部署方式：使用者自有 Cloudflare 帳號 或 Genspark 代管）
- PDF 內容中的聯絡電話 / Email 為範例資訊，請確認並更新為正式聯絡方式
- 如需串接真實 App Store / Google Play 下載連結，可於頁面加入下載按鈕

## Recommended Next Steps
1. 確認 PDF 內容中的聯絡方式、費用細節與實際 App 功能一致
2. 確認部署方式並執行部署（Cloudflare Pages）
3. 如有正式網域，設定自訂網域
