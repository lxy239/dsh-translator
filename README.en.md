# Local GPU Thinking Translator

[中文](README.md) | **English**

[![Release](https://img.shields.io/github/v/release/lxy239/dsh-translator)](https://github.com/lxy239/dsh-translator/releases)
[![License](https://img.shields.io/github/license/lxy239/dsh-translator)](LICENSE)
[![Stars](https://img.shields.io/github/stars/lxy239/dsh-translator?style=social)](https://github.com/lxy239/dsh-translator)

A DeepSeek Harness (DSH) plugin that translates the agent's **expanded reasoning** in real time with a **llama.cpp** model running on your local NVIDIA GPU, plus a sidebar **text translation workbench**. All inference happens on your machine — text never leaves your computer.

![Demo](https://raw.githubusercontent.com/lxy239/dsh-translator/main/docs/demo.gif)

🎬 [Watch the 46-second demo video (Chinese voice-over)](https://github.com/lxy239/dsh-translator/releases/download/v1.1.2/dsh-translator-demo.mp4)

![Settings page](https://raw.githubusercontent.com/lxy239/dsh-translator/main/docs/screenshots/settings-page.png)

![Translation workbench](https://raw.githubusercontent.com/lxy239/dsh-translator/main/docs/screenshots/translation-workbench.png)

## Features

- **Live reasoning translation** — the reasoning panel is translated sentence by sentence while the model is still streaming; completed sentences switch to your language immediately. Toggle between **Show original** and **Show translation**.
- **Sidebar “Local translation” page** — auto-translate toggle, local model switching, backend status.
- **Text translation workbench** — paste any text, pick a target language (Chinese/English/Japanese/Korean/French/German/Spanish/Russian; Hy-MT3 covers 102 languages), translate, copy, clear. Long text is split into ~480-character chunks and translated **two requests in parallel**.
- **Auto or on-demand translation** — a global switch plus a switch in every reasoning toolbar; when off, use “Translate this” to translate one block on demand.
- **Hot model switching** — click a model card to switch; the plugin restarts the local `llama-server` and persists the choice.
- **Accuracy pipeline** — every translation is verified for code identifiers, file paths (including `:line`), URLs, CLI flags, version strings, numbers and the glossary; on failure it retries once and then applies deterministic repairs (terms, line numbers, flags, `型号 → 模型`, …).
- **Idle GPU release** — llama-server unloads the model after 60 idle seconds (frees VRAM) and wakes up on the next request in about one second.
- **Concurrency pipeline** — server `--parallel 2` plus two in-flight client requests gives about 1.8x throughput for bursts and long documents.
- **Code protection** — fenced code blocks and inline code are passed through verbatim and never sent to the model.

## Tested models (RTX 3060 12GB, Q4_K_M)

| Model | Size | Average latency | Generation | 39-case accuracy |
| --- | --- | --- | --- | --- |
| Qwen2.5-3B | 1.80 GiB | ~210 ms | 116 tok/s | 39/39 |
| Qwen2.5-1.5B | 1.04 GiB | ~171 ms | 183 tok/s | 37/39 |
| Tencent Hunyuan HY-MT1.5-1.8B | 1.08 GiB | ~160 ms | 157 tok/s | 39/39 |
| **Tencent Hunyuan Hy-MT3-1.8B** (recommended) | 1.26 GiB | ~167 ms | 136 tok/s | **39/39** |

> Hy-MT3 covers 102 languages and follows terminology constraints natively (`agent → 智能体`, `worker → 工作线程`), with the best fidelity for paths, line numbers and flags. Optional higher-accuracy tier: Hy-MT3-7B Q4_K_M (4.79 GiB, fits a 12 GB card).

## Requirements

- **DeepSeek Harness** (desktop or web build with plugin support)
- **NVIDIA GPU** (6 GB VRAM recommended; a 1.8B Q4 model uses ~1.5–2 GB, a 3B Q4 model ~2.5–3 GB)
- **llama.cpp `llama-server`** (CUDA build for Windows, or build it yourself)
- GGUF model files (download commands below)

> Developed and tested on Windows 11 + RTX 3060 + llama.cpp `b12815` (CUDA). Linux/macOS only need the platform-specific `llama-server` and GGUF paths.

## Quick start

### 1. Get llama.cpp

Download a CUDA-enabled Windows build (pick the latest release):

```powershell
# Download the win-cuda-12.4 build from llama.cpp releases and extract it, e.g. to C:\llama.cpp
# https://github.com/ggml-org/llama.cpp/releases
```

Make sure `C:\llama.cpp\llama-server.exe` runs (CUDA DLLs next to the executable).

### 2. Download models

Pick one or more; Hy-MT3-1.8B is the recommended default:

```powershell
# Tencent Hunyuan Hy-MT3-1.8B (recommended: 102 languages + terminology constraints)
curl.exe -L -o C:\models\Hy-MT3-1.8B-Q4_K_M.gguf `
  https://hf-mirror.com/tencent/Hy-MT3-1.8B-GGUF/resolve/main/Hy-MT3-1.8B-Q4_K_M.gguf

# Tencent Hunyuan HY-MT1.5-1.8B
curl.exe -L -o C:\models\HY-MT1.5-1.8B-Q4_K_M.gguf `
  https://hf-mirror.com/tencent/HY-MT1.5-1.8B-GGUF/resolve/main/HY-MT1.5-1.8B-Q4_K_M.gguf

# Qwen2.5-1.5B / 3B (general instruction models)
curl.exe -L -o C:\models\qwen2.5-1.5b-instruct-q4_k_m.gguf `
  https://hf-mirror.com/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf
curl.exe -L -o C:\models\Qwen2.5-3B-Instruct-Q4_K_M.gguf `
  https://hf-mirror.com/Qwen/Qwen2.5-3B-Instruct-GGUF/resolve/main/Qwen2.5-3B-Instruct-Q4_K_M.gguf
```

> Use the `hf-mirror.com` mirror when Hugging Face is slow; ModelScope works too.

### 3. Configure

Open `cordis.patch.yml` and replace `<PATH_TO_LLAMA_CPP>`, `<PATH_TO_STATE>` and `<PATH_TO_MODELS>` with your directories (keep at least one `models` entry whose `path` points to a real GGUF file). See “Configuration” below.

### 4. Install into DSH

**Option A (desktop)**: open DSH → **Plugins** → **Add plugin** → select this repository folder.

**Option B (`plugin_manager`)**: call `install_bundle` with the **absolute path** of this repository as `target`.

Restart DSH once if needed so the Host and Client code load.

### 5. Use it

- Expand any reasoning block: it is translated automatically by default; the toolbar can switch to **Show original** and toggle auto-translate.
- Left sidebar → **“Local translation”**: toggle, model switch and backend status.
- Same page → **“Translate text”**: paste text → pick target language → **Translate** (`Ctrl+Enter`).

## Configuration

`config` fields in `cordis.patch.yml`:

| Key | Description |
| --- | --- |
| `api` | `openai` (llama-server) or `simple` (legacy Python `/translate` service) |
| `baseUrl` | llama-server address, default `http://127.0.0.1:8766` |
| `targetLanguage` | default target language, e.g. `zh-CN` |
| `autoStart` | start `llama-server` automatically when unreachable |
| `command` / `serverCwd` | `llama-server` executable path / working directory (quote Windows paths with spaces) |
| `stateFile` | JSON file that persists the selected model |
| `models[]` | model list: `id`, `label`, `hint`, `path`; dedicated translation models may add `promptMode` (`specialized` / `hy-mt3`) |
| `args` | llama-server arguments; `{model}` is replaced by the selected model path |
| `startTimeoutMs` / `requestTimeoutMs` | startup / per-translation timeouts |
| `accuracyRetry` | enable verification and one corrective retry (default `true`; deterministic repairs are always on) |

Default args: `--parallel 2` pairs with the two client requests; `-fa on` enables Flash Attention; `--jinja` is required by the Hy-MT3 chat template; `--sleep-idle-seconds 60` unloads the model when idle; `-ngl 99` offloads all layers to the GPU.

## How it works

- **Host** (`index.js`) registers same-origin routes:
  - `GET /thinking-translator/status`, `GET /thinking-translator/health`
  - `POST /thinking-translator/translate` `{text, targetLanguage}`
  - `GET/POST /thinking-translator/settings` (model list, switching, persistence)
  - `POST /thinking-translator/start`
  - It owns the llama-server lifecycle, model switching, translation requests, verification/retry/repairs, and idle sleeping (performed by llama-server itself).
- **Client** (`client.js`) replaces the reasoning body slot (`conversation.chat.reasoning.body`), registers the sidebar “Local translation” entry (`sidebar.panellist` + `main` panel), and implements sentence streaming, translation memory, two-request concurrency and the workbench.
- **Prompt modes**:
  - `chat`: system prompt + user text (Qwen and other general models);
  - `specialized`: HY-MT1.5 translation instruction;
  - `hy-mt3`: Hy-MT3 documented instruction plus an automatically injected **terminology reference block** (`agent translates to 智能体` …).
- **Accuracy pipeline**: extracts protected spans (inline code, path:line, URLs, flags, versions, numbers, camelCase/snake_case identifiers), verifies they survive, checks the glossary, echo and truncation, retries once with a corrective prompt when needed, then applies deterministic repairs.

## FAQ

- **Status stays “not connected”**: check that nothing else uses the `baseUrl` port and that `command` points to the right executable; run `llama-server -m <gguf> --port 8766` manually to test. Spawned-server logs go to the plugin's stderr.
- **Model switch fails**: the plugin stops the old process with `taskkill /IM llama-server.exe /F` on Windows; close manually started servers first.
- **Hy-MT3 template errors**: make sure `--jinja` is in the launch arguments.
- **Out of VRAM**: switch to a 1GB-class model (1.5B / HY-MT1.5 / Hy-MT3-1.8B) or close other GPU apps.
- **Slow translation**: confirm `-ngl 99` is effective (log line about offloaded layers); on Windows keep the CUDA DLLs next to the executable.
- **Code gets translated**: upgrade to this version (fenced code blocks are tracked line by line and inline code is protected).

## Repository layout

```
dsh-translator/
├── index.js              # Host plugin (routes, llama-server lifecycle, translation + verification)
├── client.js             # Web client (reasoning translation, sidebar page, workbench)
├── cordis.patch.yml      # DSH loader patch (installation config with placeholder paths)
├── package.json          # DSH bundle manifest
├── locale/               # plugin title/description (en/zh)
├── icon.svg
└── docs/screenshots/     # screenshots
```

## Development

- `index.js` is an ESM Host plugin exporting `apply(ctx, config)`; `client.js` is loaded by the DSH client module loader.
- Restart DSH after changes (both Host and Client code reload). `node --check index.js client.js` for a syntax check.
- For local iteration install the folder as a linked plugin: Host changes apply on restart, Client changes after a page refresh.

## License

MIT — see [LICENSE](LICENSE). Chinese documentation: [README.md](README.md).

