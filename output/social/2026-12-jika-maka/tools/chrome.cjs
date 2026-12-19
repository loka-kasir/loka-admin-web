const { spawn } = require('node:child_process'); const fs=require('node:fs'), os=require('node:os'), path=require('node:path')
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
async function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'loka-chrome-'))
  const proc = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--hide-scrollbars', '--allow-file-access-from-files', '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`, 'about:blank',
  ], { stdio: ['ignore', 'pipe', 'pipe'] })

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = ''
    const timer = setTimeout(() => reject(new Error('Chrome gagal start:\n' + stderr)), 15000)
    proc.stderr.on('data', chunk => {
      stderr += chunk.toString()
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (m) { clearTimeout(timer); resolve(m[1]) }
    })
    proc.on('exit', code => { clearTimeout(timer); reject(new Error(`Chrome keluar (${code}):\n${stderr}`)) })
  })

  const port = new URL(wsUrl).port
  const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then(r => r.json())
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
  })

  let nextId = 1
  const pending = new Map()
  const listeners = new Map()
  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data)
    if (msg.id) {
      const p = pending.get(msg.id)
      if (!p) return
      pending.delete(msg.id)
      if (msg.error) p.reject(new Error(msg.error.message))
      else p.resolve(msg.result)
    } else if (msg.method && listeners.has(msg.method)) {
      for (const fn of [...listeners.get(msg.method)]) fn(msg.params)
    }
  })
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = nextId++
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
  const onceEvent = method => new Promise(resolve => {
    if (!listeners.has(method)) listeners.set(method, new Set())
    const set = listeners.get(method)
    const fn = params => { set.delete(fn); resolve(params) }
    set.add(fn)
  })
  await send('Page.enable')
  await send('Runtime.enable')

  return {
    setViewport: (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }),
    async evaluate(expression) {
      const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text)
      return res.result.value
    },
    async goto(url) {
      const loaded = onceEvent('Page.loadEventFired')
      await send('Page.navigate', { url })
      await loaded
      await this.evaluate(`(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(img => img.complete ? null : new Promise(r => { img.onload = img.onerror = r })));
      })()`)
    },
    async screenshotJpeg(filePath, opts) {
      const { data } = await send('Page.captureScreenshot', {
        format: 'jpeg', quality: opts.quality ?? 90, clip: opts.clip, captureBeyondViewport: !!opts.fullPage,
      })
      fs.writeFileSync(filePath, Buffer.from(data, 'base64'))
    },
    async close() {
      try { ws.close() } catch {}
      proc.kill('SIGTERM')
      await new Promise(r => setTimeout(r, 300))
      try { fs.rmSync(userDataDir, { recursive: true, force: true }) } catch {}
    },
  }
}
module.exports={launchChrome}
