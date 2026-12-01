# 本地显卡思考翻译 · Local GPU Thinking Translator

**中文** | [English](README.en.md)

[![Release](https://img.shields.io/github/v/release/lxy239/dsh-translator)](https://github.com/lxy239/dsh-translator/releases)
[![License](https://img.shields.io/github/license/lxy239/dsh-translator)](LICENSE)
[![Stars](https://img.shields.io/github/stars/lxy239/dsh-translator?style=social)](https://github.com/lxy239/dsh-translator)

DeepSeek Harness（DSH）插件：调用本机 NVIDIA 显卡上的 **llama.cpp** 模型，**实时翻译 Agent 展开的思考内容**，并附带一个侧边栏**文本翻译工作台**。所有推理都在本机完成，文本不会离开你的电脑。

![演示](https://raw.githubusercontent.com/lxy239/dsh-translator/main/docs/demo.gif)

🎬 [观看 46 秒演示视频（含中文配音）](https://github.com/lxy239/dsh-translator/releases/download/v1.1.2/dsh-translator-demo.mp4)

![设置页](https://raw.githubusercontent.com/lxy239/dsh-translator/main/docs/screenshots/settings-page.png)

![文本翻译工作台](https://raw.githubusercontent.com/lxy239/dsh-translator/main/docs/screenshots/translation-workbench.png)

## 功能

- **思考内容实时翻译** —— 思考面板逐句翻译，模型还在流式输出时，已完成的句子就会显示中文译文；支持「显示原文 / 显示译文」切换。
- **侧边栏「本地翻译」页** —— 开关自动翻译、切换本地模型、查看后端状态。
- **文本翻译工作台** —— 粘贴任意文本，选择目标语言（中/英/日/韩/法/德/西/俄，Hy-MT3 支持 102 种），一键翻译、复制、清空；长文本自动分块（约 480 字符）并**两路并发**翻译。
- **自动 / 按需翻译** —— 全局开关 + 每个思考块工具栏开关；关闭时点「翻译此段」才翻译当前块。
- **模型热切换** —— 在设置页点卡片即可切换模型，插件自动重启本地 `llama-server`，选择持久化。
- **准确度保护** —— 翻译后校验代码标识符、文件路径（含 `:行号`）、URL、CLI 参数、版本号、数字和术语表；缺失时自动重试一次并做确定性修复（术语、行号、flag、`型号→模型` 等）。
- **空闲释放显存** —— llama-server 空闲 60 秒后自动卸载模型（VRAM 释放），下次翻译请求约 1 秒唤醒。
- **并发流水线** —— 服务端 `--parallel 2` + 客户端两路请求，突发多句/长文翻译吞吐约 1.8x。
- **代码块保护** —— 围栏代码块与行内代码原样保留，不发送给模型。

## 已测试模型（RTX 3060 12GB，Q4_K_M）

| 模型 | 大小 | 平均延迟 | 生成速度 | 39 项准确度测试 |
| --- | --- | --- | --- | --- |
| Qwen2.5-3B | 1.80 GiB | ~210 ms | 116 tok/s | 39/39 |
| Qwen2.5-1.5B | 1.04 GiB | ~171 ms | 183 tok/s | 37/39 |
| 腾讯混元 HY-MT1.5-1.8B | 1.08 GiB | ~160 ms | 157 tok/s | 39/39 |
| **腾讯混元 Hy-MT3-1.8B**（推荐） | 1.26 GiB | ~167 ms | 136 tok/s | **39/39** |

> Hy-MT3 支持 102 种语言、原生术语约束（`agent → 智能体`、`worker → 工作线程`），路径/行号/flag 保真度最好。
> 可选更高精度档：Hy-MT3-7B Q4_K_M（4.79 GiB，12GB 显存可运行）。

## 环境要求

- **DeepSeek Harness**（桌面版或 Web 版，支持插件/插件集）
- **NVIDIA 显卡**（建议 ≥ 6GB 显存；1.8B Q4 约 1.5–2GB，3B Q4 约 2.5–3GB）
- **llama.cpp `llama-server`**（带 CUDA 的 Windows 构建，或自行编译）
- 模型 GGUF 文件（见下方下载命令）

> 本仓库在 Windows 11 + RTX 3060 + llama.cpp `b12815`（CUDA）上开发与测试；Linux/macOS 只需把路径改成对应平台的 `llama-server` 与 GGUF 路径。

## 快速开始

### 1. 准备 llama.cpp

下载带 CUDA 的 Windows 版本（示例，换成最新 release 即可）：

```powershell
# 从 llama.cpp releases 下载 win-cuda-12.4 构建，解压到例如 C:\llama.cpp
# https://github.com/ggml-org/llama.cpp/releases
```

确保 `C:\llama.cpp\llama-server.exe` 可运行（CUDA DLL 与 exe 放在同一目录）。

### 2. 下载模型

任选一个或多个；Hy-MT3-1.8B 为推荐默认：

```powershell
# 腾讯混元 Hy-MT3-1.8B（推荐，102 语种 + 术语约束）
curl.exe -L -o C:\models\Hy-MT3-1.8B-Q4_K_M.gguf `
  https://hf-mirror.com/tencent/Hy-MT3-1.8B-GGUF/resolve/main/Hy-MT3-1.8B-Q4_K_M.gguf

# 腾讯混元 HY-MT1.5-1.8B
curl.exe -L -o C:\models\HY-MT1.5-1.8B-Q4_K_M.gguf `
  https://hf-mirror.com/tencent/HY-MT1.5-1.8B-GGUF/resolve/main/HY-MT1.5-1.8B-Q4_K_M.gguf

# Qwen2.5-1.5B / 3B（通用指令模型）
curl.exe -L -o C:\models\qwen2.5-1.5b-instruct-q4_k_m.gguf `
  https://hf-mirror.com/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf
curl.exe -L -o C:\models\Qwen2.5-3B-Instruct-Q4_K_M.gguf `
  https://hf-mirror.com/Qwen/Qwen2.5-3B-Instruct-GGUF/resolve/main/Qwen2.5-3B-Instruct-Q4_K_M.gguf
```

> 国内访问 Hugging Face 可用 `hf-mirror.com` 镜像；也可以从 ModelScope 下载。

### 3. 配置插件

打开 `cordis.patch.yml`，把 `<PATH_TO_LLAMA_CPP>`、`<PATH_TO_STATE>`、`<PATH_TO_MODELS>` 替换成你的实际目录（至少保留一个 `models` 条目，`path` 指向真实 GGUF 文件）。其余参数见下方「配置说明」。

### 4. 安装到 DSH

**方式 A（桌面版）**：打开 DSH → **插件** → **添加插件** → 选择本仓库文件夹。

**方式 B（`plugin_manager`）**：使用 `install_bundle`，`target` 填本仓库的**绝对路径**。

安装后如需要，重启一次 DSH 让 Host 与 Client 代码生效。

### 5. 使用

- 展开任意思考块：默认自动翻译成中文；工具栏可切换「显示原文」、开关「自动翻译」。
- 左侧栏 **「本地翻译」**：开关自动翻译、切换模型、查看后端状态。
- 同页下方 **「文本翻译」**：粘贴文本 → 选择目标语言 → **翻译**（`Ctrl+Enter`）。

## 配置说明

`cordis.patch.yml` 中 `config` 字段：

| 键 | 说明 |
| --- | --- |
| `api` | `openai`（llama-server）或 `simple`（兼容旧 Python `/translate` 服务） |
| `baseUrl` | llama-server 地址，默认 `http://127.0.0.1:8766` |
| `targetLanguage` | 默认目标语言，如 `zh-CN` |
| `autoStart` | 不可达时是否自动启动 `llama-server` |
| `command` / `serverCwd` | `llama-server` 可执行文件路径 / 工作目录（Windows 路径含空格时用引号） |
| `stateFile` | 持久化模型选择的 JSON 文件路径 |
| `models[]` | 模型列表：`id`、`label`、`hint`、`path`；翻译专用模型可加 `promptMode`（`specialized` / `hy-mt3`） |
| `args` | llama-server 启动参数；`{model}` 会被替换为所选模型路径 |
| `startTimeoutMs` / `requestTimeoutMs` | 启动 / 单次翻译超时 |
| `accuracyRetry` | 是否启用翻译校验与一次重试（默认 `true`，确定性修复始终开启） |

默认参数说明：`--parallel 2` 与客户端两路并发配合；`-fa on` 开启 Flash Attention；`--jinja` 是 Hy-MT3 chat template 必需；`--sleep-idle-seconds 60` 空闲自动卸载模型；`-ngl 99` 全量 GPU 卸载。

## 工作原理

- **Host 侧**（`index.js`）注册同源路由：
  - `GET /thinking-translator/status`、`GET /thinking-translator/health`
  - `POST /thinking-translator/translate` `{text, targetLanguage}`
  - `GET/POST /thinking-translator/settings`（模型列表、切换、持久化）
  - `POST /thinking-translator/start`
  - 负责：llama-server 生命周期、模型切换、翻译请求、校验/重试/确定性修复、空闲休眠（由 llama-server 自身执行）。
- **Client 侧**（`client.js`）替换思考渲染槽位（`conversation.chat.reasoning.body`），在侧边栏注册「本地翻译」（`sidebar.panellist` + `main` 面板），实现分句流式翻译、翻译记忆、双路并发、工作台。
- **提示词模式**：
  - `chat`：系统提示词 + 用户文本（Qwen 等通用模型）；
  - `specialized`：HY-MT1.5 专用翻译指令；
  - `hy-mt3`：Hy-MT3 文档格式指令 + 自动注入**术语参考块**（`agent translates to 智能体`…）。
- **准确度保护**：提取受保护片段（行内代码、路径:行号、URL、flag、版本号、数字、驼峰/下划线标识符），校验译文是否保留、术语表是否命中、是否回显/截断；必要时带纠正提示重试一次，然后做确定性修复。

## 常见问题

- **状态一直「未连接」**：确认 `baseUrl` 端口没有被占用，`command` 路径正确；查看 `llama-server` 日志（启动参数里没有 `--log-file` 时默认输出到插件 spawn 的 stderr）。也可以手动运行 `llama-server -m <gguf> --port 8766` 测试。
- **切换模型失败**：插件会用 `taskkill /IM llama-server.exe /F` 停止旧进程（Windows）。若你手动跑了另一个服务，请先关闭。
- **Hy-MT3 报错 / 模板错误**：确认启动参数里有 `--jinja`。
- **显存不足**：切到 1.5B/HY-MT1.5/Hy-MT3-1.8B（1GB 级）模型，或减少其他占 GPU 的程序。
- **翻译速度慢**：确认 `-ngl 99` 生效（日志里 `offloaded ... layers to GPU`）；Windows 下 CUDA DLL 与 exe 同目录。
- **代码被翻译了**：请确认升级到本版本（围栏代码块按行跟踪，行内代码受保护）。

## 目录结构

```
dsh-translator/
├── index.js              # Host 插件（路由、llama-server 生命周期、翻译与校验）
├── client.js             # Web Client（思考翻译、侧边栏设置页、工作台）
├── cordis.patch.yml      # DSH loader patch（安装配置，含占位路径）
├── package.json          # DSH bundle 清单
├── locale/               # 插件标题/描述（en/zh）
├── icon.svg
└── docs/screenshots/     # 截图
```

## 开发说明

- `index.js` 为 ESM Host 插件，导出 `apply(ctx, config)`；`client.js` 由 DSH Client 模块加载器加载。
- 修改后重启 DSH（Host 与 Client 代码都会重新加载）。`node --check index.js client.js` 可做语法检查。
- 本地验证：在 DSH 中安装为链接目录，修改即生效（Client 代码需刷新页面）。

## English quick start

DSH plugin that translates the agent's live reasoning in real time with a local
llama.cpp model on your NVIDIA GPU, plus a sidebar translation workbench.

1. Install llama.cpp `llama-server` (CUDA build) and download a GGUF model (Hy-MT3-1.8B recommended).
2. Edit `cordis.patch.yml`: replace `<PATH_TO_LLAMA_CPP>`, `<PATH_TO_STATE>`, `<PATH_TO_MODELS>`.
3. In DSH open **Plugins → Add plugin** and pick this folder (or use `install_bundle` with the absolute path).
4. Expand a reasoning block to see live translations; open the sidebar **Local translation** page for the toggle, model switch and text workbench.

All inference stays on your machine. See the Chinese sections above for the full configuration reference, benchmarks and troubleshooting.

## License

MIT — see [LICENSE](LICENSE).

