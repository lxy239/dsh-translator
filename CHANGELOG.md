# Changelog

## 1.1.2 — 2026-12-01

- Renamed the repository/package to `dsh-translator` (shorter clone/install path);
  the old GitHub URL redirects automatically.

## 1.1.1 — 2026-12-01

- Added a full English README (`README.en.md`) with a language switcher in both
  READMEs.

## 1.1.0 — 2026-12-01

- Added Tencent Hunyuan **Hy-MT3-1.8B** support (`promptMode: hy-mt3`): documented
  translation instruction, 102 languages, and a terminology reference block that
  the model follows (`agent → 智能体`, `worker → 工作线程`, …).
- Added `--jinja` to the default llama-server arguments (required by the Hy-MT3
  chat template, harmless for the other models).
- Accuracy pipeline: protected-token and glossary verification, one corrective
  retry, deterministic repairs (line numbers, CLI flags, glossary terms, 型号→模型),
  script checks for Japanese/Korean/Russian/Arabic targets.
- Repairs now run before verification, cutting retries and latency.
- Throughput: `--parallel 2` server plus two in-flight client requests (~1.8x for
  bursts and long documents); workbench chunks translate concurrently.
- Idle GPU release via `--sleep-idle-seconds 60` (~1 s wake-up).
- Sidebar “Local translation” page: model cards with hints, auto-translate
  toggle, backend status, and a pasted-text translation workbench with copy/clear
  and 8 target languages.
- Reasoning translation memory, fenced-code and inline-code protection, and
  incremental sentence translation.

## 1.0.0

- Initial local GPU translation plugin for DSH: reasoning body translation,
  model autoStart, per-sentence streaming translation.

