# OpenClaw Manager

🦞 **OpenClaw Manager** 是一個以 Tauri + React 打造的跨平台桌面應用程式，用於管理本地 AI Agent 服務（如 OpenClaw Gateway）的配置、運行狀態與診斷。

---

## ✨ 功能特色

- **服務管理** — 啟動、停止、重啟本地 OpenClaw Gateway 服務
- **日誌查看** — 即時讀取服務日誌，無需依賴外部 `tail` 命令
- **系統診斷** — 一鍵診斷環境配置、依賴套件與服務健康狀態
- **頻道登入精靈** — 協助各 AI 頻道（Claude、Gemini 等）完成身份驗證流程
- **Telegram HITL 測試** — 測試 Bot Token 與 Chat ID 是否正確，驗證 Human-in-the-Loop 審批流程
- **跨平台** — 支援 Windows、macOS、Linux

---

## 🖥️ 環境需求

- [Node.js](https://nodejs.org/) v18 以上
- [Rust](https://www.rust-lang.org/)（Tauri 編譯需要）
- [Python](https://www.python.org/)（Telegram HITL 功能需要）

---

## 🚀 開始使用

```bash
# 安裝相依套件
npm install

# 開發模式（熱更新）
npm run tauri:dev

# 建置發布版
npm run tauri:build
```

---

## 📁 專案結構

```
openclaw-manager/
├── src/                        # React 前端
│   ├── components/
│   │   ├── Testing/            # 診斷 & Telegram HITL 測試頁面
│   │   ├── Dashboard/          # 服務狀態總覽
│   │   └── Logs/               # 日誌查看器
│   └── lib/
│       └── logger.ts           # 前端日誌模組
├── src-tauri/                  # Tauri 後端 (Rust)
│   └── src/
│       ├── commands/
│       │   ├── service.rs      # 服務啟停、日誌讀取
│       │   └── diagnostics.rs  # 診斷、頻道登入、Telegram HITL
│       └── utils/
│           ├── shell.rs        # Gateway 程序管理
│           ├── file.rs         # 檔案工具（read_last_lines 等）
│           └── platform.rs     # 跨平台路徑解析
└── package.json
```

---

## 🔧 環境變數（`.env`）

Telegram HITL 功能需要在專案根目錄建立 `.env`：

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
```

---

## 📦 版本紀錄

| 版本 | 說明 |
|------|------|
| 0.0.7 | 新增 Telegram HITL 測試、移除外部 tail 依賴、修正 Gateway 工作目錄 |
| 0.0.6 | 系統診斷、頻道登入精靈 |

---

*MIT License · Built with [Tauri](https://tauri.app/) + [React](https://react.dev/)*
