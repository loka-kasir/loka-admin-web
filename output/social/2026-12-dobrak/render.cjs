// Merender seluruh 14 posting Minggu 1 v2 (.pages-v2/<kode>.html) menjadi 56 JPEG 1080 × 1350,
// memeriksa tata letak & gambar, serta membuat contact sheet preview-covers-v2.jpg & preview-v2-part*.jpg.
const assert = require('node:assert/strict')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const root = __dirname
const plan = JSON.parse(fs.readFileSync(path.join(root, 'plan-w1.json'), 'utf8'))
const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean)
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

async function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'loka-chrome-'))
  const proc = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    'about:blank',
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
  const pageTarget = targets.find(t => t.type === 'page')
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl)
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

  async function setViewport(width, height) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  }
  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text)
    return res.result.value
  }
  async function goto(url) {
    const loaded = onceEvent('Page.loadEventFired')
    await send('Page.navigate', { url })
    await loaded
    await evaluate(`(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => img.complete ? null : new Promise(r => { img.onload = img.onerror = r })));
    })()`)
  }
  async function screenshotJpeg(filePath, opts) {
    const { data } = await send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: opts.quality ?? 92,
      clip: opts.clip,
      captureBeyondViewport: !!opts.fullPage,
    })
    fs.writeFileSync(filePath, Buffer.from(data, 'base64'))
  }
  async function close() {
    try { ws.close() } catch {}
    proc.kill('SIGTERM')
    await new Promise(r => setTimeout(r, 300))
    try { fs.rmSync(userDataDir, { recursive: true, force: true }) } catch {}
  }

  return { setViewport, evaluate, goto, screenshotJpeg, close }
}

;(async () => {
  const chrome = await launchChrome()
  const problems = []
  let count = 0
  try {
    await chrome.setViewport(1080, 1350)
    for (const post of plan) {
      if (only.length && !only.includes(post.code)) continue
      await chrome.goto(pathToFileURL(path.join(root, '.pages-v2', `${post.code}.html`)).href)

      const found = await chrome.evaluate(`(() => [...document.querySelectorAll('.slide')].map(slide => {
        const bad = []
        if (slide.scrollHeight > 1352) bad.push('slide meluap ' + (slide.scrollHeight - 1350) + 'px')
        const stage = slide.querySelector('.in-stage')
        if (stage && stage.scrollHeight > stage.clientHeight + 2) {
          bad.push('stage meluap ' + (stage.scrollHeight - stage.clientHeight) + 'px')
        }
        for (const image of slide.querySelectorAll('img')) {
          if (image.naturalWidth === 0) bad.push('gambar gagal: ' + image.getAttribute('src'))
        }
        return { file: slide.dataset.file, bad: [...new Set(bad)] }
      }))()`)

      assert.deepEqual(found.map(f => f.file), post.files)
      for (const [index, slide] of found.entries()) {
        if (slide.bad.length) problems.push([slide.file, slide.bad])
        await chrome.evaluate(`(() => {
          document.querySelectorAll('.slide').forEach((el, i) => { el.style.display = i === ${index} ? '' : 'none' })
          window.scrollTo(0, 0)
        })()`)
        await chrome.screenshotJpeg(path.join(root, slide.file), {
          quality: 92,
          clip: { x: 0, y: 0, width: 1080, height: 1350, scale: 1 },
        })
        count++
      }
    }

    if (!only.length) {
      const coversHtml = path.join(root, '.pages-v2', '_sheet-covers.html')
      const items = plan.map(p => `
        <figure>
          <img src="${pathToFileURL(path.join(root, p.files[0])).href}">
          <figcaption><b>${p.code}</b> · ${p.dateLabel}<br>${p.styleLabel}</figcaption>
        </figure>`).join('')
      fs.writeFileSync(coversHtml, `<!doctype html><html><body style="margin:0;padding:24px;background:#0b0c10;font-family:-apple-system,sans-serif;color:#fff">
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px">${items}</div>
        <style>figure{margin:0;background:#16181f;border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,.12)}img{width:100%;display:block}figcaption{padding:8px 10px;font-size:12px;line-height:1.35;color:#cbd5e1}</style>
      </body></html>`)
      await chrome.setViewport(1900, 1400)
      await chrome.goto(pathToFileURL(coversHtml).href)
      const ch = await chrome.evaluate('document.documentElement.scrollHeight')
      await chrome.screenshotJpeg(path.join(root, 'preview-covers-v2.jpg'), {
        quality: 88,
        fullPage: true,
        clip: { x: 0, y: 0, width: 1900, height: ch, scale: 1 },
      })

      for (const [label, slice] of [
        ['preview-v2-part1.jpg', plan.slice(0, 7)],
        ['preview-v2-part2.jpg', plan.slice(7, 14)],
      ]) {
        const sheetHtml = path.join(root, '.pages-v2', `_${label}.html`)
        const rows = slice.map(p => `
          <div style="margin-bottom:20px">
            <div style="font-size:14px;font-weight:700;margin-bottom:6px;color:#93c5fd">${p.code} · ${p.dateLabel} · ${p.product} · ${p.styleLabel} — ${p.title}</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
              ${p.files.map(f => `<img src="${pathToFileURL(path.join(root, f)).href}" style="width:100%;display:block;border-radius:8px">`).join('')}
            </div>
          </div>`).join('')
        fs.writeFileSync(sheetHtml, `<!doctype html><html><body style="margin:0;padding:22px;background:#0b0c10;font-family:-apple-system,sans-serif;color:#fff">${rows}</body></html>`)
        await chrome.setViewport(1680, 2600)
        await chrome.goto(pathToFileURL(sheetHtml).href)
        const sh = await chrome.evaluate('document.documentElement.scrollHeight')
        await chrome.screenshotJpeg(path.join(root, label), {
          quality: 84,
          fullPage: true,
          clip: { x: 0, y: 0, width: 1680, height: sh, scale: 1 },
        })
      }
    }
  } finally {
    await chrome.close()
  }

  if (!only.length) {
    fs.writeFileSync(
      path.join(root, 'layout-validation-w1.json'),
      JSON.stringify({ checked_at: new Date().toISOString(), slides: count, problems }, null, 2) + '\n',
    )
  }
  console.log(`${count} JPEG dirender; ${problems.length} slide bermasalah.`)
  if (problems.length) {
    console.log(JSON.stringify(problems.slice(0, 40), null, 2))
    process.exitCode = 1
  }
})().catch(err => {
  console.error(err.stack || err.message || err)
  process.exit(1)
})
