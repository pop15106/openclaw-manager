# OpenClaw Manager

🌟 **OpenClaw 跨平台管理工具** - 高性能 AI 配置與代理管理系統，整合 Pixiu 強化母體。

## 🚀 專案介紹

OpenClaw Manager 是一個桌面端應用程式，採用 Tauri + React 打造，協助開發者輕鬆配置、監控並管理本地與遠端的 AI Agents。本專案與 **Pixiu 強化母體（PixiuCore）** 深度整合，所有 AI 工具的規則、技能與工作流程統一由母體中央管理。

## ✨ 核心特色

- **跨平台支援**：Windows、macOS 與 Linux 原生體驗
- **高效能介面**：基於 React 18 與 Vite 的極速前端
- **系統級權限**：透過 Tauri 深度整合本地檔案、終端機與通知服務
- **Pixiu 母體整合**：Claude Code、Gemini Antigravity 統一使用同一套規則與技能庫
- **Token Guardian**：自動節省 token 消耗的智慧提醒機制

---

## 🏗️ Pixiu 強化母體架構

本專案的 AI 協作能力由 **PixiuCore** 母艦驅動，架構如下：

```
C:\PixiuCore\                    ← 母艦根目錄
├── user_rules.md                ← 7 層憲法核心規則
├── CLAUDE.md                    ← Claude Code 全域啟動協議
├── .agent\
│   ├── skills\                  ← 176 個技能（/plan、/tdd、/code-review...）
│   ├── workflows\               ← 76 個工作流程（/compact、/checkpoint...）
│   └── rules\                   ← 50 條規則（風格、安全、Token Guardian）
├── setup.bat                    ← 安裝腳本（設定環境變數 + 寫入 GEMINI.md）
└── pack-for-friend.bat          ← 打包腳本（給朋友的一鍵分享工具）

~\.claude\
├── CLAUDE.md                    ← 全域啟動協議（載入母體規則）
└── commands\ → (junction)       ← 符號連結指向 PixiuCore\.agent\workflows\

~\.gemini\
└── GEMINI.md                    ← Gemini Antigravity 全域指令（由 setup.bat 生成）
```

**資料流向：**
```
PixiuCore（唯一來源）
    ├─→ Claude Code  （透過 additionalDirectories + ~/.claude/CLAUDE.md）
    └─→ Gemini Antigravity（透過 ~/.gemini/GEMINI.md）
```

---

## 💻 在本機使用 Pixiu 母體

### 前置需求

- Windows 10/11
- [Git](https://git-scm.com/) 已安裝
- Claude Code 或 Gemini Antigravity 已安裝

### 步驟一：取得母體

```bash
git clone https://github.com/pop15106/pixiu-core C:\PixiuCore
```

或由朋友執行 `pack-for-friend.bat` 打包後，解壓到 `C:\PixiuCore`。

### 步驟二：執行安裝腳本

在 `C:\PixiuCore\` 目錄下，**右鍵以系統管理員執行** `setup.bat`：

```
C:\PixiuCore\setup.bat
```

安裝腳本會自動完成以下四件事：

| 步驟 | 動作 | 結果 |
|------|------|------|
| 1 | 設定 `PIXIU_CORE_PATH` 環境變數 | 其他腳本可找到母體位置 |
| 2 | 建立 `~\.gemini\` 目錄 | Gemini 設定目錄 |
| 3 | 寫入 `~\.gemini\GEMINI.md` | Gemini Antigravity 啟動協議 |
| 4 | 嵌入 `user_rules.md` 規則 | 母體規則注入 Gemini |

安裝完成後**重新啟動終端機**讓環境變數生效。

### 步驟三：驗證安裝

開啟 Claude Code，應看到以下啟動訊息：

```
⚡ Pixiu 強化母體已連線
載入：Pixiu 7 層憲法 + ECC 全集（176 skills · 76 commands · 50 rules）
可用指令：/plan /tdd /code-review /verify /devfleet ...
```

---

## 📦 打包分享給朋友

若要將母體打包給其他人使用，執行：

```
C:\PixiuCore\pack-for-friend.bat
```

此腳本會：
1. `git pull` 同步最新版本
2. 將 `.agent\`、`user_rules.md`、`CLAUDE.md`、`setup.bat` 打包為 `pixiu-mothership.zip`
3. 輸出到桌面，詢問是否開啟資料夾

收到 zip 的朋友只需：
1. 解壓到任意資料夾（建議 `C:\PixiuCore`）
2. 執行 `setup.bat`
3. 重啟終端機 / Antigravity

---

## 🛠️ OpenClaw Manager 開發指南

### 環境需求

- [Node.js](https://nodejs.org/) v18 以上
- [Rust](https://www.rust-lang.org/)（用於 Tauri 編譯）

### 安裝與啟動

```bash
# 安裝相依套件
npm install

# 開發模式（Tauri + React）
npm run tauri:dev

# 建置發布版
npm run tauri:build
```

## 📖 文件導覽

- [docs/Architecture.md](docs/Architecture.md) — 目錄架構與技術棧
- [docs/RoadMap.md](docs/RoadMap.md) — 未來發展與功能清單
- [.agent/](.agent/) — AI 協作規範（由 PixiuCore 母艦驅動）

---

*Created by OpenClaw Team · Powered by Pixiu 強化母體*
