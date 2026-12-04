import puppeteer from 'puppeteer-core'
import { mkdir, rm, writeFile } from 'fs/promises'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const OUTDIR = '.shots'
const URL = 'http://127.0.0.1:5174/'

await rm(OUTDIR, { recursive: true, force: true })
await mkdir(OUTDIR, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 },
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--force-device-scale-factor=1'],
})

const page = await browser.newPage()
await page.goto(URL, { waitUntil: 'networkidle0', timeout: 30000 })
await page.evaluate(() => new Promise(r => setTimeout(r, 1200)))

const full = await page.screenshot({ fullPage: true, type: 'png' })
await writeFile(`${OUTDIR}/fullpage.png`, full)

// scroll captures
const sections = ['top', 'about', 'work', 'caps', 'contact']
for (const id of sections) {
  const el = await page.$(`#${id}`)
  if (el) {
    await page.evaluate((e) => e.scrollIntoView({ block: 'start' }), el)
    await page.evaluate(() => new Promise(r => setTimeout(r, 400)))
  }
  const shot = await page.screenshot({ type: 'png' })
  await writeFile(`${OUTDIR}/${id}.png`, shot)
}

// 打开第二个项目（策划案）的详情弹层，验证四段式链路渲染
try {
  await page.evaluate(() => document.querySelector('#work').scrollIntoView({ block: 'start' }))
  await page.evaluate(() => new Promise(r => setTimeout(r, 500)))
  const cards = await page.$$('.work__grid .card')
  if (cards[2]) await cards[2].click()
  await page.evaluate(() => new Promise(r => setTimeout(r, 900)))
  const modal = await page.screenshot({ type: 'png' })
  await writeFile(`${OUTDIR}/modal.png`, modal)
} catch (e) {
  console.log('modal 截图失败:', e.message)
}

await browser.close()
console.log('screenshots saved to', OUTDIR)
