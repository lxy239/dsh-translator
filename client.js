window.__ModuleLoader__.load({
  id: '@local/dsh-local-gpu-thinking-translator',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useRef, useState } = React

    const NS = 'localGpuThinkingTranslator'
    const ROUTE = '/thinking-translator'
    const PANEL_ID = 'local-thinking-translator'
    const STYLE_TAG = 'lgtt-style'
    const AUTO_KEY = 'lgtt:autoTranslate'
    const CLASS = {
      root: 'lgtt-root',
      bar: 'lgtt-bar',
      badge: 'lgtt-badge',
      dot: 'lgtt-dot',
      action: 'lgtt-action',
      meta: 'lgtt-meta',
      error: 'lgtt-error',
      notice: 'lgtt-notice',
      content: 'lgtt-content',
      fallback: 'lgtt-fallback',
      autoGroup: 'lgtt-auto-group',
      autoLabel: 'lgtt-auto-label',
      switch: 'lgtt-switch',
      knob: 'lgtt-knob',
      panel: 'lgtt-panel',
      panelTitle: 'lgtt-panel-title',
      panelDesc: 'lgtt-panel-desc',
      section: 'lgtt-section',
      sectionTitle: 'lgtt-section-title',
      row: 'lgtt-row',
      rowMain: 'lgtt-row-main',
      rowLabel: 'lgtt-row-label',
      rowHint: 'lgtt-row-hint',
      models: 'lgtt-models',
      modelCard: 'lgtt-model-card',
      modelRadio: 'lgtt-model-radio',
      modelLabel: 'lgtt-model-label',
      modelHint: 'lgtt-model-hint',
      status: 'lgtt-status',
      statusDot: 'lgtt-status-dot',
      errorLine: 'lgtt-error-line',
      spinner: 'lgtt-spin',
      workbench: 'lgtt-workbench',
      pane: 'lgtt-pane',
      paneHeader: 'lgtt-pane-header',
      textarea: 'lgtt-textarea',
      resultBox: 'lgtt-result',
      controls: 'lgtt-controls',
      selectLabel: 'lgtt-select-label',
      select: 'lgtt-select',
      primary: 'lgtt-primary',
      secondary: 'lgtt-secondary',
      inlineAction: 'lgtt-inline-action',
    }
    const MAX_FRAGMENT_CHARS = 1200
    const MEMORY_LIMIT = 600
    // The local server runs with --parallel 2; keep two translation requests in
    // flight so bursts of sentences overlap on the GPU instead of queueing.
    const TRANSLATE_CONCURRENCY = 2

    const en = {
      gpuReady: 'Local GPU',
      gpuStarting: 'Local GPU starting',
      gpuWaiting: 'Local GPU not ready',
      gpuOffline: 'Local GPU offline',
      offline: 'The local translation service is not reachable. Start it or enable autoStart in the plugin config.',
      starting: 'Loading the local GPU model…',
      translating: 'Translating…',
      failed: 'Translation failed',
      retry: 'Retry',
      showOriginal: 'Show original',
      showTranslation: 'Show translation',
      chineseSource: 'The source is already Chinese; nothing to translate.',
      autoTranslate: 'Auto-translate',
      translateThis: 'Translate this',
      manualHint: 'Auto-translate is off — use “Translate this” to translate one block on demand.',
      autoHintOn: 'Expanded reasoning is translated automatically; switch off to translate on demand.',
      panelLabel: 'Local translation',
      configTitle: 'Local GPU translation',
      configDesc: 'Translate the agent’s expanded reasoning with a local llama.cpp model. Changes apply immediately.',
      modelsTitle: 'Model',
      modelsHint: 'Faster models answer sooner; larger models read more naturally. Switching restarts the local server (a few seconds).',
      statusTitle: 'Backend',
      backendReady: 'Ready',
      backendDown: 'Not running',
      currentModel: 'Active model',
      switchingModel: 'Switching model…',
      loadFailed: 'Could not read the local settings.',
      modelHintFast: 'fastest — short sentences well under 0.2 s',
      modelHintQuality: 'higher quality — best for nuanced text',
      workbenchTitle: 'Translate text',
      workbenchHint: 'Paste any text and translate it locally — nothing leaves this machine.',
      sourceLabel: 'Source',
      resultLabel: 'Translation',
      sourcePlaceholder: 'Paste or type text here… (Ctrl+Enter to translate)',
      resultPlaceholder: 'The translation appears here.',
      targetLanguage: 'Target language',
      translateAction: 'Translate',
      clear: 'Clear',
      copy: 'Copy',
      copied: 'Copied',
      chars: 'chars',
      emptySource: 'Enter some text first.',
      languageZh: 'Simplified Chinese',
      languageEn: 'English',
      languageJa: 'Japanese',
      languageKo: 'Korean',
      languageFr: 'French',
      languageDe: 'German',
      languageEs: 'Spanish',
      languageRu: 'Russian',
    }
    const zh = {
      gpuReady: '本地显卡',
      gpuStarting: '本地显卡启动中',
      gpuWaiting: '本地显卡未就绪',
      gpuOffline: '本地显卡未连接',
      offline: '本地翻译服务未连接：请启动服务，或在插件配置中开启 autoStart。',
      starting: '正在加载本地显卡模型…',
      translating: '翻译中…',
      failed: '翻译失败',
      retry: '重试',
      showOriginal: '显示原文',
      showTranslation: '显示译文',
      chineseSource: '原文已是中文，无需翻译。',
      autoTranslate: '自动翻译',
      translateThis: '翻译此段',
      manualHint: '自动翻译已关闭，点「翻译此段」可按需翻译当前内容。',
      autoHintOn: '思考面板中的译文会自动生成；关闭后可点「翻译此段」按需翻译。',
      panelLabel: '本地翻译',
      configTitle: '本地显卡翻译',
      configDesc: '用本地 llama.cpp 模型翻译 Agent 展开的思考内容，修改立即生效。',
      modelsTitle: '模型',
      modelsHint: '小模型响应更快，大模型翻译更通顺。切换会重启本地服务（几秒钟）。',
      statusTitle: '后端状态',
      backendReady: '运行中',
      backendDown: '未运行',
      currentModel: '当前模型',
      switchingModel: '正在切换模型…',
      loadFailed: '读取本地配置失败。',
      modelHintFast: '极速 — 短句通常 0.2 秒内',
      modelHintQuality: '高质量 — 适合更细腻的文本',
      workbenchTitle: '文本翻译',
      workbenchHint: '粘贴任意文本，用本地模型翻译，内容不会离开这台机器。',
      sourceLabel: '原文',
      resultLabel: '译文',
      sourcePlaceholder: '在这里粘贴或输入文本…（Ctrl+Enter 翻译）',
      resultPlaceholder: '译文会显示在这里。',
      targetLanguage: '目标语言',
      translateAction: '翻译',
      clear: '清空',
      copy: '复制',
      copied: '已复制',
      chars: '字符',
      emptySource: '请先输入要翻译的文本。',
      languageZh: '简体中文',
      languageEn: '英语',
      languageJa: '日语',
      languageKo: '韩语',
      languageFr: '法语',
      languageDe: '德语',
      languageEs: '西班牙语',
      languageRu: '俄语',
    }

    const css = [
      '.lgtt-root{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.lgtt-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-height:22px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-badge{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-dot{flex:none;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-idle-primary)}',
      '.lgtt-root[data-lgtt-state="ready"] .lgtt-dot{background:var(--dsw-alias-state-success-primary)}',
      '.lgtt-root[data-lgtt-state="starting"] .lgtt-dot{background:var(--dsw-alias-state-warn-primary)}',
      '.lgtt-root[data-lgtt-state="offline"] .lgtt-dot{background:var(--dsw-alias-state-error-primary)}',
      '.lgtt-action{appearance:none;border:0;background:transparent;padding:0 2px;margin:0;font:inherit;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);cursor:pointer;border-radius:4px}',
      '.lgtt-action:hover{color:var(--dsw-alias-label-primary)}',
      '.lgtt-action:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.lgtt-meta{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-error{font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary)}',
      '.lgtt-notice{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-content{margin-top:2px;min-width:0}',
      '.lgtt-fallback{white-space:pre-wrap;word-break:break-word;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}',
      '.lgtt-auto-group{display:inline-flex;align-items:center;gap:6px;margin-inline-start:auto}',
      '.lgtt-auto-label{font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-switch{position:relative;flex:none;width:32px;height:18px;border-radius:9px;border:0;background:var(--dsw-alias-border-l2);cursor:pointer;transition:background .15s;padding:0}',
      '.lgtt-switch[aria-checked="true"]{background:var(--dsw-alias-brand-primary)}',
      '.lgtt-switch:disabled{opacity:.5;cursor:default}',
      '.lgtt-knob{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-bg-base);transition:transform .15s}',
      '.lgtt-switch[aria-checked="true"] .lgtt-knob{transform:translateX(14px)}',
      '.lgtt-panel{display:flex;flex-direction:column;gap:18px;padding:24px 28px;max-width:720px;color:var(--dsw-alias-label-primary)}',
      '.lgtt-panel-title{margin:0;font-size:20px;line-height:28px;font-weight:600}',
      '.lgtt-panel-desc{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-section{display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--dsw-alias-border-l1);padding-top:16px}',
      '.lgtt-section-title{margin:0;font-size:13px;font-weight:600;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:28px}',
      '.lgtt-row-main{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.lgtt-row-label{font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}',
      '.lgtt-row-hint{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-models{display:flex;flex-direction:column;gap:8px}',
      '.lgtt-model-card{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:10px 12px;cursor:pointer;text-align:left;font:inherit;color:inherit}',
      '.lgtt-model-card:hover:not(:disabled){border-color:var(--dsw-alias-border-l2)}',
      '.lgtt-model-card[data-active="true"]{border-color:var(--dsw-alias-brand-primary)}',
      '.lgtt-model-card:disabled{cursor:default;opacity:.7}',
      '.lgtt-model-radio{position:relative;flex:none;width:14px;height:14px;border-radius:50%;border:1.5px solid var(--dsw-alias-label-secondary)}',
      '.lgtt-model-card[data-active="true"] .lgtt-model-radio{border-color:var(--dsw-alias-brand-primary)}',
      '.lgtt-model-card[data-active="true"] .lgtt-model-radio::after{content:"";position:absolute;inset:3px;border-radius:50%;background:var(--dsw-alias-brand-primary)}',
      '.lgtt-model-label{font-size:13px;line-height:20px}',
      '.lgtt-model-hint{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-status{display:inline-flex;align-items:center;gap:6px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-status-dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-idle-primary)}',
      '.lgtt-status-dot[data-ok="true"]{background:var(--dsw-alias-state-success-primary)}',
      '.lgtt-error-line{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary)}',
      '.lgtt-workbench{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
      '@media (max-width:900px){.lgtt-workbench{grid-template-columns:1fr}}',
      '.lgtt-pane{display:flex;flex-direction:column;gap:6px;min-width:0}',
      '.lgtt-pane-header{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-textarea{width:100%;min-height:160px;resize:vertical;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:20px;padding:10px 12px;outline:none}',
      '.lgtt-textarea:focus{border-color:var(--dsw-alias-brand-primary)}',
      '.lgtt-result{min-height:160px;max-height:420px;overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px;padding:10px 12px;white-space:pre-wrap;word-break:break-word}',
      '.lgtt-result[data-empty="true"]{color:var(--dsw-alias-label-secondary)}',
      '.lgtt-controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '.lgtt-select-label{display:inline-flex;align-items:center;gap:6px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.lgtt-select{font:inherit;font-size:12px;height:28px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);padding:0 8px}',
      '.lgtt-primary{height:30px;padding:0 14px;border:0;border-radius:8px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);font:inherit;font-size:13px;cursor:pointer}',
      '.lgtt-primary:disabled{opacity:.5;cursor:default}',
      '.lgtt-primary:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.lgtt-secondary{height:30px;padding:0 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;cursor:pointer}',
      '.lgtt-secondary:disabled{opacity:.5;cursor:default}',
      '.lgtt-inline-action{appearance:none;border:0;background:transparent;padding:0;font:inherit;font-size:12px;color:var(--dsw-alias-label-secondary);cursor:pointer}',
      '.lgtt-inline-action:hover:not(:disabled){color:var(--dsw-alias-label-primary)}',
      '.lgtt-inline-action:disabled{opacity:.5;cursor:default}',
      '.lgtt-spin{display:inline-block;width:10px;height:10px;border-radius:50%;border:1.5px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-brand-primary);animation:lgtt-spin .9s linear infinite}',
      '@keyframes lgtt-spin{to{transform:rotate(360deg)}}',
      '@media (prefers-reduced-motion:reduce){.lgtt-spin{animation:none}}',
    ].join('\n')

    /* ---------------------------------------------------------------- */
    /* Translation memory (survives collapse/expand of the same body)    */
    /* ---------------------------------------------------------------- */
    const memory = new Map()
    function memoryGet(key) {
      return memory.get(key)
    }
    function memorySet(key, value) {
      if (memory.size >= MEMORY_LIMIT) {
        const first = memory.keys().next()
        if (!first.done) memory.delete(first.value)
      }
      memory.set(key, value)
    }

    /* ---------------------------------------------------------------- */
    /* Auto-translate preference (shared by toolbar switch and panel)    */
    /* ---------------------------------------------------------------- */
    const preference = { autoTranslate: readAutoPreference() }
    const preferenceListeners = new Set()
    function readAutoPreference() {
      try {
        const raw = window.localStorage.getItem(AUTO_KEY)
        return raw === null ? true : raw === '1'
      } catch (_error) {
        return true
      }
    }
    function writeAutoPreference(next) {
      preference.autoTranslate = next
      try {
        window.localStorage.setItem(AUTO_KEY, next ? '1' : '0')
      } catch (_error) {
        // localStorage may be unavailable; the in-memory value still applies.
      }
      for (const listener of [...preferenceListeners]) listener()
    }
    function useAutoTranslate() {
      const [value, setValue] = useState(preference.autoTranslate)
      useEffect(() => {
        const listener = () => setValue(preference.autoTranslate)
        preferenceListeners.add(listener)
        return () => {
          preferenceListeners.delete(listener)
        }
      }, [])
      return [value, writeAutoPreference]
    }

    /* ---------------------------------------------------------------- */
    /* Fragmentation: paragraph → line → sentence, preserving spacing    */
    /* ---------------------------------------------------------------- */
    function hasLatin(text) {
      return /[A-Za-z\u00C0-\u024F\u0400-\u04FF]/.test(text)
    }
    function countCjk(text) {
      const match = text.match(/[\u3400-\u9FFF\uF900-\uFAFF]/g)
      return match === null ? 0 : match.length
    }
    function countLatin(text) {
      const match = text.match(/[A-Za-z]/g)
      return match === null ? 0 : match.length
    }
    function looksChinese(text) {
      const cjk = countCjk(text)
      if (cjk === 0) return false
      return cjk >= countLatin(text) * 1.5
    }
    function isSkippable(text) {
      if (text.trim() === '') return true
      if (!hasLatin(text)) return true
      return looksChinese(text)
    }

    function splitLongFragment(text, suffix, complete, out) {
      let remaining = text
      let nextSuffix = suffix
      while (remaining.length > MAX_FRAGMENT_CHARS) {
        let cut = MAX_FRAGMENT_CHARS
        const spaceAt = Math.max(remaining.lastIndexOf(' ', cut), remaining.lastIndexOf('\t', cut), remaining.lastIndexOf('\n', cut))
        if (spaceAt > Math.floor(MAX_FRAGMENT_CHARS * 0.4)) cut = spaceAt
        const before = remaining.slice(0, cut)
        const after = remaining.slice(cut)
        const whitespace = after.match(/^[ \t]*/u)[0]
        out.push({ text: before, suffix: whitespace, complete: true, skip: false })
        remaining = after.slice(whitespace.length)
        nextSuffix = suffix
      }
      out.push({ text: remaining, suffix: nextSuffix, complete, skip: false })
    }

    function splitFragments(source, running) {
      const text = String(source ?? '').replace(/\r\n?/g, '\n')
      const fragments = []
      let cursor = 0
      let inFence = false

      const pushFragment = (fragmentText, suffix, complete) => {
        if (fragmentText === '' && suffix === '') return
        if (fragmentText === '') {
          if (fragments.length > 0) fragments[fragments.length - 1].suffix += suffix
          else fragments.push({ text: '', suffix, complete: true, skip: true })
          return
        }
        if (isSkippable(fragmentText)) {
          fragments.push({ text: fragmentText, suffix, complete, skip: true })
          return
        }
        splitLongFragment(fragmentText, suffix, complete, fragments)
      }

      const pushLine = (line, lineComplete, trailing) => {
        let start = 0
        const boundary = /[.!?。！？;；](?=[ \t]|$)/gu
        let match
        while ((match = boundary.exec(line)) !== null) {
          const end = match.index + 1
          const rest = line.slice(end)
          const whitespace = rest.match(/^[ \t]*/u)[0]
          pushFragment(line.slice(start, end), whitespace, true)
          start = end + whitespace.length
          boundary.lastIndex = start
        }
        const tail = line.slice(start)
        if (tail === '') {
          if (fragments.length > 0) fragments[fragments.length - 1].suffix += trailing
          else if (trailing !== '') fragments.push({ text: '', suffix: trailing, complete: true, skip: true })
          return
        }
        pushFragment(tail, trailing, lineComplete)
      }

      const addParagraph = (chunk, complete, separator) => {
        if (chunk === '') {
          if (separator !== '') {
            if (fragments.length > 0) fragments[fragments.length - 1].suffix += separator
            else fragments.push({ text: '', suffix: separator, complete: true, skip: true })
          }
          return
        }
        // Track fenced code blocks line by line: a fence may start right after a
        // text line (without a blank line), so a paragraph-level check is not
        // enough. Lines inside a fence are always passed through verbatim.
        const lines = chunk.split('\n')
        for (let i = 0; i < lines.length; i += 1) {
          const line = lines[i]
          const lastLine = i === lines.length - 1
          const lineComplete = complete || !lastLine
          const trailing = lastLine ? separator : '\n'
          const fenceMarker = /^[\t ]*```/u.test(line)
          if (fenceMarker) {
            inFence = !inFence
            fragments.push({ text: line, suffix: trailing, complete: true, skip: true })
            continue
          }
          if (inFence) {
            fragments.push({ text: line, suffix: trailing, complete: true, skip: true })
            continue
          }
          pushLine(line, lineComplete, trailing)
        }
      }

      const separator = /\n(?:[\t ]*\n)+/gu
      let match
      while ((match = separator.exec(text)) !== null) {
        addParagraph(text.slice(cursor, match.index), true, match[0])
        cursor = match.index + match[0].length
      }
      addParagraph(text.slice(cursor), !running, '')
      return fragments
    }

    /* ---------------------------------------------------------------- */
    /* Incremental translator controller                                 */
    /* ---------------------------------------------------------------- */
    class TranslationController {
      constructor(options) {
        this.translate = options.translate
        this.publish = options.publish
        this.lifetime = new AbortController()
        this.fragments = []
        this.inflight = new Set()
        this.pending = false
        this.failed = false
        this.ready = false
        this.error = undefined
        this.source = ''
        this.running = false
      }

      get disposed() {
        return this.lifetime.signal.aborted
      }

      languageKey() {
        return this.language ?? 'zh-CN'
      }

      setLanguage(language) {
        if (this.language === language) return
        this.language = language
        this.emit()
        this.run()
      }

      setReady(ready) {
        if (this.ready === ready) return
        this.ready = ready
        if (ready && this.failed) {
          this.failed = false
          this.error = undefined
        }
        this.emit()
        this.run()
      }

      update(source, running) {
        this.source = String(source ?? '')
        this.running = running === true
        this.fragments = splitFragments(this.source, this.running)
        this.emit()
        this.run()
      }

      displayText() {
        const language = this.languageKey()
        return this.fragments
          .map((fragment) => {
            if (fragment.skip) return fragment.text + fragment.suffix
            const cached = memoryGet(language + '\u0000' + fragment.text)
            return (cached !== undefined ? cached : fragment.text) + fragment.suffix
          })
          .join('')
      }

      snapshot() {
        const translated = this.fragments.filter((fragment) => !fragment.skip)
        const skippedAll = translated.length === 0 && this.fragments.length > 0
        return {
          text: this.displayText(),
          pending: this.pending,
          failed: this.failed,
          ready: this.ready,
          skippedAll,
          error: this.error ?? null,
          source: this.source,
        }
      }

      emit() {
        if (this.disposed) return
        this.publish(this.snapshot())
      }

      retry() {
        if (this.disposed) return
        this.failed = false
        this.error = undefined
        this.emit()
        this.run()
      }

      dispose() {
        this.lifetime.abort()
      }

      nextFragment(language) {
        for (const fragment of this.fragments) {
          if (fragment.skip || !fragment.complete) continue
          if (fragment.text.trim() === '') continue
          const key = language + '\u0000' + fragment.text
          if (memoryGet(key) !== undefined) continue
          if (this.inflight.has(key)) continue
          return fragment
        }
        return undefined
      }

      async run() {
        if (this.disposed || this.pending || this.failed || !this.ready) return
        const language = this.languageKey()
        if (this.nextFragment(language) === undefined) return
        this.pending = true
        this.emit()
        const worker = async () => {
          for (;;) {
            if (this.disposed || this.failed) return
            const fragment = this.nextFragment(language)
            if (fragment === undefined) return
            const key = language + '\u0000' + fragment.text
            this.inflight.add(key)
            try {
              const translated = await this.translate(fragment.text, language, this.lifetime.signal)
              if (this.disposed) return
              if (typeof translated !== 'string') {
                this.failed = true
                this.error = 'invalid translation response'
                return
              }
              memorySet(key, translated)
              this.emit()
            } catch (error) {
              if (!this.disposed) {
                this.failed = true
                this.error = error instanceof Error ? error.message : String(error)
              }
              return
            } finally {
              this.inflight.delete(key)
            }
          }
        }
        try {
          await Promise.all(Array.from({ length: TRANSLATE_CONCURRENCY }, () => worker()))
        } finally {
          if (!this.disposed) {
            this.pending = false
            this.emit()
          }
        }
      }
    }

    /* ---------------------------------------------------------------- */
    /* Small shared controls                                             */
    /* ---------------------------------------------------------------- */
    function Switch(props) {
      const { checked, onChange, disabled } = props
      return h('button', {
        className: CLASS.switch,
        type: 'button',
        role: 'switch',
        'aria-checked': checked === true,
        disabled: disabled === true,
        onClick: () => onChange(checked !== true),
      }, h('span', { className: CLASS.knob, 'aria-hidden': true }))
    }

    function shortModelName(model) {
      if (typeof model !== 'string' || model === '') return ''
      const parts = model.split(/[\\/]/u)
      return parts[parts.length - 1] || model
    }

    function useHostSettings() {
      const [settings, setSettings] = useState(undefined)
      const [error, setError] = useState(undefined)
      const load = useCallback(async (force = false) => {
        try {
          const response = await fetch(`${ROUTE}/settings`, { headers: { accept: 'application/json' } })
          if (!response.ok) throw new Error(`HTTP ${response.status}`)
          const payload = await response.json()
          setSettings(payload)
          setError(undefined)
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err))
        }
      }, [])
      useEffect(() => {
        load()
        const timer = setInterval(() => {
          load()
        }, 6000)
        return () => clearInterval(timer)
      }, [load])
      return { settings, error, reload: load, setSnapshot: setSettings }
    }

    /* ---------------------------------------------------------------- */
    /* Sidebar panel icon + settings page                                */
    /* ---------------------------------------------------------------- */
    function PanelIcon(props) {
      const size = typeof props.size === 'number' ? props.size : 18
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': true,
        style: { display: 'block' },
      }, [
        h('rect', { key: 'a', x: 3.2, y: 4.2, width: 17.6, height: 12.6, rx: 3, stroke: 'currentColor', strokeWidth: 1.6 }),
        h('path', { key: 'b', d: 'M8 20h8', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
        h('path', { key: 'c', d: 'M7.5 8.2h5.2M7.5 11.2h4', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
        h('path', { key: 'd', d: 'M15.6 7.6l1.8 1.6-1.8 1.6', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      ])
    }

    const LANGUAGES = [
      { value: 'zh-CN', key: 'languageZh' },
      { value: 'English', key: 'languageEn' },
      { value: 'Japanese', key: 'languageJa' },
      { value: 'Korean', key: 'languageKo' },
      { value: 'French', key: 'languageFr' },
      { value: 'German', key: 'languageDe' },
      { value: 'Spanish', key: 'languageEs' },
      { value: 'Russian', key: 'languageRu' },
    ]

    /** Split text into model-friendly chunks without breaking words/sentences too badly. */
    function buildTranslationChunks(text, maxChars = 480) {
      const paragraphs = String(text).replace(/\r\n?/g, '\n').split(/\n{2,}/u)
      const chunks = []
      let buffer = ''
      const flush = () => {
        const trimmed = buffer.trim()
        if (trimmed !== '') chunks.push(trimmed)
        buffer = ''
      }
      const pushLong = (paragraph) => {
        const sentences = paragraph.split(/(?<=[.!?。！？;；])\s+/u)
        let piece = ''
        for (const sentence of sentences) {
          if (sentence.length > maxChars) {
            if (piece !== '') {
              chunks.push(piece)
              piece = ''
            }
            for (let i = 0; i < sentence.length; i += maxChars) chunks.push(sentence.slice(i, i + maxChars))
            continue
          }
          if (piece !== '' && piece.length + sentence.length + 1 > maxChars) {
            chunks.push(piece)
            piece = sentence
          } else {
            piece = piece === '' ? sentence : `${piece} ${sentence}`
          }
        }
        if (piece !== '') chunks.push(piece)
      }
      for (const paragraph of paragraphs) {
        const value = paragraph.trim()
        if (value === '') continue
        if (value.length > maxChars) {
          flush()
          pushLong(value)
          continue
        }
        if (buffer !== '' && buffer.length + value.length + 2 > maxChars) flush()
        buffer = buffer === '' ? value : `${buffer}\n\n${value}`
      }
      flush()
      return chunks
    }

    function copyText(text) {
      const fallback = () => {
        try {
          const area = document.createElement('textarea')
          area.value = text
          area.setAttribute('readonly', '')
          area.style.position = 'fixed'
          area.style.opacity = '0'
          document.body.appendChild(area)
          area.select()
          document.execCommand('copy')
          area.remove()
        } catch (_error) {
          // Clipboard is unavailable; nothing else to do.
        }
      }
      if (navigator.clipboard !== undefined && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).catch(fallback)
      } else {
        fallback()
      }
    }

    function ConfigPanel(props) {
      const t = typeof props.t === 'function' ? props.t : (key) => key
      const [autoTranslate, setAutoTranslate] = useAutoTranslate()
      const { settings, error, reload, setSnapshot } = useHostSettings()
      const [switching, setSwitching] = useState(undefined)
      const [submitError, setSubmitError] = useState(undefined)
      const [source, setSource] = useState('')
      const [resultText, setResultText] = useState('')
      const [targetLanguage, setTargetLanguage] = useState('zh-CN')
      const [translating, setTranslating] = useState(false)
      const [progress, setProgress] = useState({ done: 0, total: 0 })
      const [workbenchError, setWorkbenchError] = useState(undefined)
      const [copied, setCopied] = useState(false)

      const runTranslate = async () => {
        if (translating) return
        const text = source.trim()
        if (text === '') {
          setWorkbenchError(t('emptySource'))
          return
        }
        const chunks = buildTranslationChunks(text)
        if (chunks.length === 0) return
        setTranslating(true)
        setWorkbenchError(undefined)
        setResultText('')
        setProgress({ done: 0, total: chunks.length })
        try {
          // Real chunks in all translation instructions are independent, so
          // translate up to TRANSLATE_CONCURRENCY chunks at once; the server runs
          // with matching --parallel slots.
          const parts = new Array(chunks.length).fill('')
          let completed = 0
          let nextIndex = 0
          let failed = false
          const translateChunk = async (index) => {
            const response = await fetch(`${ROUTE}/translate`, {
              method: 'POST',
              headers: { 'content-type': 'application/json', accept: 'application/json' },
              body: JSON.stringify({ text: chunks[index], targetLanguage }),
            })
            const payload = await response.json().catch(() => ({}))
            if (!response.ok) throw new Error(payload.message || `HTTP ${response.status}`)
            parts[index] = typeof payload.translation === 'string' ? payload.translation : ''
            completed += 1
            setProgress({ done: completed, total: chunks.length })
            setResultText(parts.filter((part) => part !== '').join('\n\n'))
          }
          const worker = async () => {
            while (!failed && nextIndex < chunks.length) {
              const index = nextIndex
              nextIndex += 1
              try {
                await translateChunk(index)
              } catch (err) {
                failed = true
                throw err
              }
            }
          }
          await Promise.all(Array.from({ length: TRANSLATE_CONCURRENCY }, () => worker()))
        } catch (err) {
          setWorkbenchError(err instanceof Error ? err.message : String(err))
        } finally {
          setTranslating(false)
          setProgress({ done: 0, total: 0 })
        }
      }

      const copyResult = () => {
        if (resultText === '') return
        copyText(resultText)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      }

      const chooseModel = async (modelId) => {
        if (switching !== undefined || modelId === settings?.selected) return
        setSwitching(modelId)
        setSubmitError(undefined)
        try {
          const response = await fetch(`${ROUTE}/settings`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', accept: 'application/json' },
            body: JSON.stringify({ modelId }),
          })
          const payload = await response.json().catch(() => ({}))
          if (!response.ok) throw new Error(payload.message || `HTTP ${response.status}`)
          setSnapshot(payload)
          await reload(true)
        } catch (err) {
          setSubmitError(err instanceof Error ? err.message : String(err))
        } finally {
          setSwitching(undefined)
        }
      }

      const models = Array.isArray(settings?.models) ? settings.models : []
      const backend = settings?.backend
      const errorText = error !== undefined ? `${t('loadFailed')} (${error})` : undefined

      return h('div', { className: CLASS.panel, 'data-lgtt-panel': 'true' }, [
        h('div', { key: 'head' }, [
          h('h1', { className: CLASS.panelTitle, key: 'title' }, t('configTitle')),
          h('p', { className: CLASS.panelDesc, key: 'desc' }, t('configDesc')),
        ]),
        h('section', { className: CLASS.section, key: 'behavior' }, [
          h('h2', { className: CLASS.sectionTitle, key: 't' }, t('autoTranslate')),
          h('div', { className: CLASS.row, key: 'row' }, [
            h('div', { className: CLASS.rowMain, key: 'main' }, [
              h('span', { className: CLASS.rowLabel, key: 'label' }, t('autoTranslate')),
              h('p', { className: CLASS.rowHint, key: 'hint' }, autoTranslate ? t('autoHintOn') : t('manualHint')),
            ]),
            h(Switch, {
              key: 'switch',
              checked: autoTranslate,
              onChange: setAutoTranslate,
            }),
          ]),
        ]),
        h('section', { className: CLASS.section, key: 'models' }, [
          h('h2', { className: CLASS.sectionTitle, key: 't' }, t('modelsTitle')),
          h('p', { className: CLASS.rowHint, key: 'hint' }, t('modelsHint')),
          h('div', { className: CLASS.models, key: 'list' }, models.map((model) => h('button', {
            key: model.id,
            type: 'button',
            className: CLASS.modelCard,
            'data-active': model.active === true,
            disabled: switching !== undefined,
            onClick: () => {
              chooseModel(model.id)
            },
          }, [
            h('span', { className: CLASS.modelRadio, key: 'radio', 'aria-hidden': true }),
            h('span', { className: CLASS.rowMain, key: 'text' }, [
              h('span', { className: CLASS.modelLabel, key: 'label' }, model.label),
              h('span', { className: CLASS.modelHint, key: 'hint' }, model.hint || (model.id === 'fast' ? t('modelHintFast') : model.id === 'quality' ? t('modelHintQuality') : '')),
            ]),
          ]))),
          switching !== undefined ? h('p', { className: CLASS.rowHint, key: 'switching' }, [
            h('span', { className: CLASS.spinner, key: 'spin', 'aria-hidden': true }),
            ' ',
            t('switchingModel'),
          ]) : null,
        ]),
        h('section', { className: CLASS.section, key: 'status' }, [
          h('h2', { className: CLASS.sectionTitle, key: 't' }, t('statusTitle')),
          h('div', { className: CLASS.row, key: 'ready' }, [
            h('span', { className: CLASS.status, key: 'left' }, [
              h('span', { className: CLASS.statusDot, key: 'dot', 'data-ok': backend?.ready === true, 'aria-hidden': true }),
              backend?.ready === true ? t('backendReady') : t('backendDown'),
            ]),
            h('span', { className: CLASS.rowHint, key: 'model' }, backend?.model ? shortModelName(backend.model) : '—'),
          ]),
        ]),
        h('section', { className: CLASS.section, key: 'workbench' }, [
          h('h2', { className: CLASS.sectionTitle, key: 'title' }, t('workbenchTitle')),
          h('p', { className: CLASS.rowHint, key: 'hint' }, t('workbenchHint')),
          h('div', { className: CLASS.workbench, key: 'grid' }, [
            h('div', { className: CLASS.pane, key: 'source' }, [
              h('div', { className: CLASS.paneHeader, key: 'head' }, [
                h('span', { key: 'label' }, t('sourceLabel')),
                h('span', { key: 'count' }, `${source.length} ${t('chars')}`),
              ]),
              h('textarea', {
                className: CLASS.textarea,
                key: 'input',
                value: source,
                placeholder: t('sourcePlaceholder'),
                spellCheck: false,
                onChange: (event) => setSource(event.target.value),
                onKeyDown: (event) => {
                  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
                    event.preventDefault()
                    runTranslate()
                  }
                },
              }),
            ]),
            h('div', { className: CLASS.pane, key: 'result' }, [
              h('div', { className: CLASS.paneHeader, key: 'head' }, [
                h('span', { key: 'label' }, t('resultLabel')),
                h('button', {
                  className: CLASS.inlineAction,
                  key: 'copy',
                  type: 'button',
                  disabled: resultText === '' || translating,
                  onClick: copyResult,
                }, copied ? t('copied') : t('copy')),
              ]),
              h('div', {
                className: CLASS.resultBox,
                key: 'output',
                'data-empty': resultText === '' && !translating,
              }, translating
                ? `${t('translating')}${progress.total > 1 ? ` ${progress.done}/${progress.total}` : ''}`
                : (resultText === '' ? t('resultPlaceholder') : resultText)),
            ]),
          ]),
          h('div', { className: CLASS.controls, key: 'controls' }, [
            h('label', { className: CLASS.selectLabel, key: 'lang' }, [
              t('targetLanguage'),
              h('select', {
                className: CLASS.select,
                key: 'select',
                value: targetLanguage,
                onChange: (event) => setTargetLanguage(event.target.value),
              }, LANGUAGES.map((language) => h('option', { key: language.value, value: language.value }, t(language.key)))),
            ]),
            h('button', {
              className: CLASS.primary,
              key: 'translate',
              type: 'button',
              disabled: translating || source.trim() === '',
              onClick: runTranslate,
            }, translating ? t('translating') : t('translateAction')),
            h('button', {
              className: CLASS.secondary,
              key: 'clear',
              type: 'button',
              disabled: translating,
              onClick: () => {
                setSource('')
                setResultText('')
                setWorkbenchError(undefined)
              },
            }, t('clear')),
          ]),
          workbenchError !== undefined ? h('p', { className: CLASS.errorLine, key: 'error' }, workbenchError) : null,
        ]),
        errorText !== undefined ? h('p', { className: CLASS.errorLine, key: 'error' }, errorText) : null,
        submitError !== undefined ? h('p', { className: CLASS.errorLine, key: 'submit-error' }, submitError) : null,
      ])
    }

    /* ---------------------------------------------------------------- */
    /* Reasoning body                                                    */
    /* ---------------------------------------------------------------- */
    function LocalGpuTranslationBody(props) {
      const t = typeof props.t === 'function' ? props.t : (key) => key
      const rawText = typeof props.rawText === 'string' ? props.rawText : ''
      const text = typeof props.text === 'string' ? props.text : rawText
      const running = props.running === true
      const renderFactorySlot = props.renderFactorySlot
      const [backend, setBackend] = useState({ state: 'checking', model: undefined, gpu: undefined, error: undefined })
      const [translation, setTranslation] = useState({ text, pending: false, failed: false, ready: false, skippedAll: false, error: null })
      const [showOriginal, setShowOriginal] = useState(false)
      const [autoTranslate, setAutoTranslate] = useAutoTranslate()
      const [blockForce, setBlockForce] = useState(false)
      const [backendReady, setBackendReady] = useState(false)
      const controllerRef = useRef(undefined)
      const languageRef = useRef('zh-CN')
      const enabled = autoTranslate || blockForce
      const enabledRef = useRef(enabled)

      useEffect(() => {
        enabledRef.current = enabled
      }, [enabled])

      useEffect(() => {
        if (!autoTranslate) setBlockForce(false)
      }, [autoTranslate])

      const translate = useCallback(async (fragmentText, language, signal) => {
        const response = await fetch(`${ROUTE}/translate`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          body: JSON.stringify({ text: fragmentText, targetLanguage: language }),
          signal,
        })
        let payload
        try {
          payload = await response.json()
        } catch (_error) {
          payload = undefined
        }
        if (!response.ok || payload === undefined || typeof payload.translation !== 'string') {
          const message = payload !== undefined && typeof payload.message === 'string'
            ? payload.message
            : `local translation service responded HTTP ${String(response.status)}`
          const error = new Error(message)
          error.status = response.status
          throw error
        }
        return payload.translation
      }, [])

      useEffect(() => {
        const controller = new TranslationController({ translate, publish: setTranslation })
        controllerRef.current = controller
        controller.setLanguage(languageRef.current)
        controller.update(text, running)
        return () => {
          controller.dispose()
          controllerRef.current = undefined
        }
        // The controller is created once per mounted reasoning body.
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [])

      useEffect(() => {
        controllerRef.current?.update(text, running)
      }, [text, running])

      useEffect(() => {
        let cancelled = false
        let timer
        const poll = async () => {
          try {
            const response = await fetch(`${ROUTE}/status`, { headers: { accept: 'application/json' } })
            const payload = await response.json()
            if (cancelled) return
            const ready = payload !== undefined && payload.ready === true
            if (payload !== undefined && payload.config !== undefined && typeof payload.config.targetLanguage === 'string') {
              languageRef.current = payload.config.targetLanguage
            }
            const model = payload !== undefined && payload.backend !== null && typeof payload.backend === 'object'
              ? payload.backend.model
              : undefined
            const gpu = payload !== undefined && payload.backend !== null && typeof payload.backend === 'object'
              ? payload.backend.gpu
              : undefined
            const stateName = ready
              ? 'ready'
              : payload !== undefined && payload.starting === true
                ? 'starting'
                : 'waiting'
            setBackend({ state: stateName, model, gpu, error: payload !== undefined ? payload.error : undefined })
            setBackendReady(ready)
            controllerRef.current?.setLanguage(languageRef.current)
            controllerRef.current?.setReady(ready && enabledRef.current)
            if (!ready) timer = setTimeout(poll, 2500)
          } catch (error) {
            if (cancelled) return
            setBackend({ state: 'offline', model: undefined, gpu: undefined, error: error instanceof Error ? error.message : String(error) })
            setBackendReady(false)
            controllerRef.current?.setReady(false)
            timer = setTimeout(poll, 4000)
          }
        }
        poll()
        return () => {
          cancelled = true
          if (timer !== undefined) clearTimeout(timer)
        }
      }, [])

      useEffect(() => {
        controllerRef.current?.setReady(backendReady && enabled)
      }, [backendReady, enabled])

      const backendState = backend.state === 'ready'
        ? 'ready'
        : backend.state === 'starting'
          ? 'starting'
          : backend.state === 'offline'
            ? 'offline'
            : 'waiting'
      const modelLabel = shortModelName(backend.model)
      const badgeLabel = backendState === 'ready'
        ? t('gpuReady')
        : backendState === 'starting'
          ? t('gpuStarting')
          : backendState === 'offline'
            ? t('gpuOffline')
            : t('gpuWaiting')
      const displayText = !enabled || showOriginal
        ? text
        : (translation.text !== '' ? translation.text : text)
      const canToggle = enabled && translation.ready && !translation.skippedAll
      const showOfflineNotice = enabled && !translation.ready && (backendState === 'offline' || backendState === 'waiting')
      const contentProps = { text: displayText, running }

      const children = [
        h('div', { className: CLASS.bar, key: 'bar' }, [
          h('span', { className: CLASS.badge, key: 'badge' }, [
            h('span', { className: CLASS.dot, key: 'dot', 'aria-hidden': true }),
            h('span', { key: 'label' }, badgeLabel),
            modelLabel !== '' && backendState === 'ready' ? h('span', { key: 'model' }, `· ${modelLabel}`) : null,
          ]),
          canToggle ? h('button', {
            className: CLASS.action,
            key: 'toggle',
            type: 'button',
            onClick: () => setShowOriginal((value) => !value),
          }, showOriginal ? t('showTranslation') : t('showOriginal')) : null,
          !enabled ? h('button', {
            className: CLASS.action,
            key: 'translate-this',
            type: 'button',
            onClick: () => setBlockForce(true),
          }, t('translateThis')) : null,
          translation.pending ? h('span', { className: CLASS.meta, key: 'pending', role: 'status' }, t('translating')) : null,
          translation.failed ? h('span', { className: CLASS.error, key: 'failed', role: 'status' }, t('failed')) : null,
          translation.failed ? h('button', {
            className: CLASS.action,
            key: 'retry',
            type: 'button',
            onClick: () => controllerRef.current?.retry(),
          }, t('retry')) : null,
          h('span', { className: CLASS.autoGroup, key: 'auto' }, [
            h('span', { className: CLASS.autoLabel, key: 'label' }, t('autoTranslate')),
            h(Switch, {
              key: 'switch',
              checked: autoTranslate,
              onChange: setAutoTranslate,
            }),
          ]),
        ]),
        showOfflineNotice ? h('p', { className: CLASS.notice, key: 'offline' }, t('offline')) : null,
        translation.skippedAll ? h('p', { className: CLASS.notice, key: 'skip' }, t('chineseSource')) : null,
        h('div', { className: CLASS.content, key: 'content' }, typeof renderFactorySlot === 'function'
          ? renderFactorySlot('conversation.chat.reasoning.content', contentProps)
          : h('div', { className: CLASS.fallback }, displayText)),
      ]
      return h('div', {
        className: CLASS.root,
        'data-lgtt': 'true',
        'data-lgtt-state': backendState,
        'data-lgtt-model': modelLabel,
        'data-lgtt-enabled': enabled ? '1' : '0',
      }, children)
    }

    /* ---------------------------------------------------------------- */
    /* Client plugin                                                     */
    /* ---------------------------------------------------------------- */
    function apply(ctx) {
      ctx.effect(() => {
        if (document.querySelector(`style[data-lgtt-style]`) !== null) return () => {}
        const style = document.createElement('style')
        style.dataset.lgttStyle = STYLE_TAG
        style.textContent = css
        document.head.appendChild(style)
        return () => {
          style.remove()
        }
      }, 'local-gpu-thinking-translator: styles')

      ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'local-gpu-thinking-translator: locale')

      const translateText = (key) => {
        try {
          return ctx.locale.bind(NS)(key)
        } catch (_error) {
          return key
        }
      }

      ctx.slots.inject('conversation.chat.reasoning.body', () => ctx.slots.register({
        name: 'conversation.chat.reasoning.body',
        priority: 50,
        locale: NS,
      }, LocalGpuTranslationBody))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 30,
        label: () => translateText('panelLabel'),
      }, PanelIcon))

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
        locale: NS,
      }, ConfigPanel))
    }

    return { inject: ['slots', 'locale'], apply }
  },
})
