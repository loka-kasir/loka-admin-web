// Render 6 slide (slides.html) ke JPEG 1080x1350 + contact sheet preview.jpg + validasi overflow & gambar
const assert = require('node:assert/strict')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const root = __dirname
const plan = JSON.parse(fs.readFileSync(path.join(root, 'plan.json'), 'utf8'))
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

async function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'loka-rel-chrome-'))
  const proc = spawn(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] },
  )

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = ''
    const timer = setTimeout(() => reject(new Error('Chrome gagal start:\n' + stderr)), 15000)
    proc.stderr.on('data', chunk => {
      stderr += chunk.toString()
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (m) {
        clearTimeout(timer)
        resolve(m[1])
      }
    })
    proc.on('exit', code => {
      clearTimeout(timer)
      reject(new Error(`Chrome keluar (${code}):\n${stderr}`))
    })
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
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++
      pending.set(id, { resolve, reject })
      ws.send(JSON.stringify({ id, method, params }))
    })
  const onceEvent = method =>
    new Promise(resolve => {
      if (!listeners.has(method)) listeners.set(method, new Set())
      const set = listeners.get(method)
      const fn = params => {
        set.delete(fn)
        resolve(params)
      }
      set.add(fn)
    })
  await send('Page.enable')
  await send('Runtime.enable')

  return {
    setViewport: (width, height) =>
      send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }),
    async evaluate(expression) {
      const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
      if (res.exceptionDetails)
        throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text)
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
        format: 'jpeg',
        quality: opts.quality ?? 92,
        clip: opts.clip,
        captureBeyondViewport: !!opts.fullPage,
      })
      fs.writeFileSync(filePath, Buffer.from(data, 'base64'))
    },
    async close() {
      try {
        ws.close()
      } catch {}
      proc.kill('SIGTERM')
      await new Promise(r => setTimeout(r, 300))
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true })
      } catch {}
    },
  }
}

;(async () => {
  const chrome = await launchChrome()
  const problems = []
  try {
    await chrome.setViewport(1080, 1350)
    await chrome.goto(pathToFileURL(path.join(root, 'slides.html')).href)
    const found = await chrome.evaluate(`(() => [...document.querySelectorAll('.slide')].map(slide => {
      const bad = []
      if (slide.scrollHeight > 1352) bad.push('slide meluap ' + (slide.scrollHeight - 1350) + 'px')
      const stage = slide.querySelector('.stage')
      if (stage && stage.scrollHeight > stage.clientHeight + 2) bad.push('stage meluap ' + (stage.scrollHeight - stage.clientHeight) + 'px')
      for (const img of slide.querySelectorAll('img')) if (img.naturalWidth === 0) bad.push('gambar gagal: ' + img.getAttribute('src'))
      return { file: slide.dataset.file, scrollHeight: slide.scrollHeight, bad }
    }))()`)
    assert.deepEqual(
      found.map(f => f.file),
      plan.files,
    )
    for (const [idx, slide] of found.entries()) {
      if (slide.bad.length) problems.push([slide.file, slide.bad])
      await chrome.evaluate(
        `(() => { document.querySelectorAll('.slide').forEach((el, i) => { el.style.display = i === ${idx} ? '' : 'none' }); window.scrollTo(0, 0) })()`,
      )
      await chrome.screenshotJpeg(path.join(root, slide.file), {
        quality: 92,
        clip: { x: 0, y: 0, width: 1080, height: 1350, scale: 1 },
      })
    }

    // Contact sheet preview.jpg (3x2 grid)
    const sheetHtml = path.join(root, '_preview.html')
    const imgs = plan.files
      .map(
        (f, i) =>
          `<figure><img src="${pathToFileURL(path.join(root, f)).href}"><figcaption>Slide ${i + 1} / 6</figcaption></figure>`,
      )
      .join('')
    fs.writeFileSync(
      sheetHtml,
      `<!doctype html><html><body style="margin:0;padding:24px;background:#0a0c12;font-family:-apple-system,sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px">${imgs}</div><style>figure{margin:0;background:#16181f;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.15)}img{width:100%;display:block}figcaption{padding:8px 12px;font-size:14px;font-weight:700;color:#cbd5e1}</style></body></html>`,
    )
    await chrome.setViewport(1680, 1800)
    await chrome.goto(pathToFileURL(sheetHtml).href)
    const h = await chrome.evaluate('document.documentElement.scrollHeight')
    await chrome.screenshotJpeg(path.join(root, 'preview.jpg'), {
      quality: 88,
      fullPage: true,
      clip: { x: 0, y: 0, width: 1680, height: h, scale: 1 },
    })
    fs.unlinkSync(sheetHtml)
  } finally {
    await chrome.close()
  }

  fs.writeFileSync(
    path.join(root, 'layout-validation.json'),
    JSON.stringify({ slides: plan.files.length, issues: problems.length, problems }, null, 2) + '\n',
  )
  console.log(`Rendered ${plan.files.length} slides (1080x1350) + preview.jpg. Issues: ${problems.length}`)
  if (problems.length) {
    console.error(JSON.stringify(problems, null, 2))
    process.exit(1)
  }
})()
