#!/usr/bin/env node
// Layout check for could be yours — the measurable rules of the layout spec (../SKILL.md).
//
// Serves the built site from dist/ (or checks a running server with --url), opens each page at
// several widths with "reduce motion", saves a full-page and a first-screen screenshot of each
// to .layout-check/, and checks:
//   L1/L9  nothing makes the page scroll sideways
//   L6     two bands with the same tinted background don't touch
//   L7     the h1 is the largest text (and, warning only, 1.25 × the h2 from 640px)
//   L10    running text has at most 75 characters per line; from 640px cards at least 35
//   L11    every image reserves its space (warning: ratio outside 4:5, 1:1, 3:4, 3:2, 4:3, 2:3)
//   L13    the first screen of / at 390 × 844 and 1280 × 800 names Svenja, the craft and
//          Tägerwilen, and shows the main button in full
//   L17    tap targets: 44 × 44px below 1024px, 24 × 24px from there (links in running text exempt)
// Exits with 1 when a MUST rule fails, with 2 when it cannot run.
//
//   npm run build && npm run layout:check
//   npm run layout:check -- --url http://localhost:4321 --widths 390,1280 --pages /
//   npm run layout:check -- --motion      (keep animations, wait for the intro)

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize, relative, resolve, sep } from "node:path"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"

const root = resolve(fileURLToPath(new URL("../../../..", import.meta.url)))

const { values: options } = parseArgs({
  options: {
    url: { type: "string" },
    widths: { type: "string", default: "360,390,640,768,1024,1280,1600" },
    pages: { type: "string", default: "/,/impressum/,/datenschutz/" },
    out: { type: "string", default: join(root, ".layout-check") },
    motion: { type: "boolean", default: false },
    help: { type: "boolean", short: "h", default: false },
  },
})

if (options.help) {
  console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n\nimport")[0])
  process.exit(0)
}

// Screen heights that go with the widths: two phones, a phone on its side (the sm edge, where two
// columns are narrowest), a tablet, a small laptop, a laptop, a desktop.
const heights = { 360: 780, 390: 844, 640: 360, 768: 1024, 1024: 768, 1280: 800, 1600: 900 }
// L13 is checked at these two screens only.
const referenceScreens = ["390x844", "1280x800"]
const firstScreenMustShow = [
  { label: "could be yours", pattern: /could be yours/i },
  { label: "Svenja", pattern: /svenja/i },
  { label: "the craft", pattern: /schneider|bekleidungsgestalt|änderung|massanfertig|schnitt/i },
  { label: "Tägerwilen", pattern: /tägerwilen/i },
]
const imageRatios = [4 / 5, 1, 3 / 4, 3 / 2, 4 / 3, 2 / 3]

const widths = options.widths.split(",").map((w) => Number.parseInt(w, 10))
const pages = options.pages.split(",").map((p) => p.trim())
const outDir = resolve(options.out)

function stop(message) {
  console.error(`layout-check: ${message}`)
  process.exit(2)
}

// ------------------------------------------------------------------------------------------------
// A small static server for dist/: directory → index.html, otherwise 404.html.

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
}

function serve(dir) {
  const base = dir.endsWith(sep) ? dir : dir + sep
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname)
    let file = normalize(join(dir, path))
    if (file !== dir && !file.startsWith(base)) {
      response.writeHead(403).end()
      return
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html")
    if (!existsSync(file)) {
      const notFound = join(dir, "404.html")
      response.writeHead(404, { "content-type": contentTypes[".html"] })
      response.end(existsSync(notFound) ? readFileSync(notFound) : "Not found")
      return
    }
    response.writeHead(200, {
      "content-type": contentTypes[extname(file)] ?? "application/octet-stream",
    })
    response.end(readFileSync(file))
  })
  return new Promise((done) => server.listen(0, "127.0.0.1", () => done(server)))
}

// ------------------------------------------------------------------------------------------------
// Chromium: Playwright's own, else the one preinstalled in Claude's cloud sessions, else Chrome.

async function launchBrowser() {
  let chromium
  try {
    ;({ chromium } = await import("playwright"))
  } catch {
    stop("Playwright is not installed. Run `npm install` in the project.")
  }
  const attempts = [{}]
  if (process.env.LAYOUT_CHECK_CHROMIUM) {
    attempts.unshift({ executablePath: process.env.LAYOUT_CHECK_CHROMIUM })
  }
  if (existsSync("/opt/pw-browsers/chromium")) {
    attempts.push({ executablePath: "/opt/pw-browsers/chromium" })
  }
  attempts.push({ channel: "chrome" })
  for (const attempt of attempts) {
    try {
      return await chromium.launch(attempt)
    } catch {
      // try the next one
    }
  }
  stop(
    "no browser found. Run `npx playwright install chromium` once, or set LAYOUT_CHECK_CHROMIUM " +
      "to the path of a Chrome or Chromium executable.",
  )
}

// ------------------------------------------------------------------------------------------------
// Everything measured inside the page. Runs in the browser, so it can only use browser APIs.

function measure({ firstScreenPatterns }) {
  const html = document.documentElement
  const W = html.clientWidth
  const H = window.innerHeight

  // Visible on screen: rendered, not hidden, not clipped away like .sr-only (the skip link).
  const isVisible = (el) => {
    if (!el.checkVisibility({ visibilityProperty: true })) return false
    const style = getComputedStyle(el)
    if (style.clipPath.startsWith("inset(50%") || style.clip === "rect(0px, 0px, 0px, 0px)") {
      return false
    }
    const r = el.getBoundingClientRect()
    return r.width > 1 && r.height > 1
  }
  const isHidden = (el) => Boolean(el.closest("[aria-hidden='true']"))
  const textOf = (el) =>
    (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim()
  const describe = (el) => {
    const text = textOf(el).slice(0, 48)
    const section = el.closest("section[id], section[aria-label], footer, header, article")
    const where = section
      ? section.id
        ? ` in #${section.id}`
        : section.getAttribute("aria-label")
          ? ` in "${section.getAttribute("aria-label")}"`
          : ` in ${section.tagName.toLowerCase()}`
      : ""
    return `${el.tagName.toLowerCase()}${text ? ` "${text}"` : ""}${where}`
  }
  const px = (value) => Number.parseFloat(value)

  // L1/L9: sideways scrolling and what causes it.
  const culprits = []
  for (const el of document.body.querySelectorAll("*")) {
    const style = getComputedStyle(el)
    if (style.position === "fixed" || style.display === "inline") continue
    const r = el.getBoundingClientRect()
    if (r.width === 0) continue
    const sticksOut = r.right > W + 1
    const contentSticksOut =
      style.overflowX === "visible" &&
      el.scrollWidth > el.clientWidth + 1 &&
      r.left + el.scrollWidth > W + 1
    if (!sticksOut && !contentSticksOut) continue
    let clipped = false
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      if (getComputedStyle(a).overflowX !== "visible") {
        clipped = true
        break
      }
    }
    if (!clipped) culprits.push(el)
  }
  const overflow = {
    pageWidth: html.scrollWidth,
    screenWidth: W,
    culprits: culprits
      .filter((el) => !culprits.some((other) => other !== el && el.contains(other)))
      .slice(0, 5)
      .map((el) => `${describe(el)} is ${Math.round(el.scrollWidth)}px wide`),
  }

  // L6: the bands of the page, top to bottom, with their background.
  const main = document.querySelector("main")
  const pageBackground = getComputedStyle(document.body).backgroundColor
  const bands = [...(main?.children ?? [])]
    .filter((el) => getComputedStyle(el).position !== "fixed" && isVisible(el))
    .map((el) => {
      const background = getComputedStyle(el).backgroundColor
      return {
        name:
          el.id ||
          el.getAttribute("aria-label") ||
          textOf(el.querySelector("h1, h2") ?? el).slice(0, 30),
        background: background === "rgba(0, 0, 0, 0)" ? pageBackground : background,
      }
    })

  // L7: the h1's size against the largest other text in <main>.
  const ownText = (el) =>
    [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
  const texts = [...(main?.querySelectorAll("*") ?? [])].filter(
    (el) => ownText(el) && !isHidden(el) && isVisible(el),
  )
  const h1 = main?.querySelector("h1")
  const inH1 = texts.filter((el) => h1?.contains(el))
  const h1Size = Math.max(0, ...inH1.map((el) => px(getComputedStyle(el).fontSize)))
  const others = texts
    .filter((el) => !h1?.contains(el))
    .map((el) => ({ what: describe(el), size: px(getComputedStyle(el).fontSize) }))
    .sort((a, b) => b.size - a.size)
  const h2Size = Math.max(
    0,
    ...[...(main?.querySelectorAll("h2") ?? [])]
      .filter(isVisible)
      .map((el) => px(getComputedStyle(el).fontSize)),
  )
  const type = { h1Size, h2Size, largestOther: others[0] ?? null }

  // L10: characters per rendered line in running text.
  const range = document.createRange()
  const lineLengths = (el) => {
    const lines = []
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent
      for (let i = 0; i < text.length; i++) {
        range.setStart(node, i)
        range.setEnd(node, i + 1)
        const rect = range.getClientRects()[0]
        if (!rect || rect.width === 0) continue
        const middle = rect.top + rect.height / 2
        let line = lines.find((l) => Math.abs(l.middle - middle) < rect.height / 2)
        if (!line) {
          line = { middle, chars: 0 }
          lines.push(line)
        }
        line.chars++
      }
    }
    return lines.sort((a, b) => a.middle - b.middle).map((l) => l.chars)
  }
  const blocks = [...document.querySelectorAll("main p, main li, main dd, main blockquote")]
    .filter((el) => !el.querySelector("p, li, div, ul, ol, blockquote"))
    .filter((el) => !isHidden(el) && isVisible(el) && textOf(el).length >= 80)
    .map((el) => {
      const lengths = lineLengths(el)
      const full = lengths.slice(0, -1) // the last line is allowed to be short
      const sorted = [...full].sort((a, b) => a - b)
      return {
        what: describe(el),
        fontSize: px(getComputedStyle(el).fontSize),
        lines: lengths.length,
        longest: Math.max(0, ...full),
        median: sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0,
      }
    })

  // L11: images reserve their space; their rendered shape.
  const images = [...document.querySelectorAll("main img")]
    .filter((img) => isVisible(img))
    .map((img) => {
      const r = img.getBoundingClientRect()
      return {
        what: `img "${(img.alt || img.currentSrc.split("/").pop() || "").slice(0, 48)}"`,
        reserved:
          (img.hasAttribute("width") && img.hasAttribute("height")) ||
          getComputedStyle(img).aspectRatio !== "auto",
        ratio: r.width / r.height,
        small: r.width < 96 || r.height < 96,
      }
    })

  // L13: the text in the first screen of <main>, and whether the main button fits in it.
  let firstScreen = ""
  if (main) {
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement
      if (!parent || !node.textContent.trim() || isHidden(parent) || !isVisible(parent)) continue
      range.selectNodeContents(node)
      const r = range.getBoundingClientRect()
      if (r.width === 0 || r.bottom <= 0 || r.top >= H) continue
      firstScreen += ` ${node.textContent}`
    }
  }
  firstScreen = firstScreen.replace(/\s+/g, " ")
  const button = main?.querySelector("a.btn, button.btn")
  const buttonRect = button?.getBoundingClientRect()
  const firstScreenCheck = {
    missing: firstScreenPatterns
      .filter(({ source, flags }) => !new RegExp(source, flags).test(firstScreen))
      .map(({ label }) => label),
    button: button ? textOf(button) : null,
    buttonInside: Boolean(
      buttonRect && buttonRect.top >= 0 && buttonRect.bottom <= H && buttonRect.right <= W,
    ),
  }

  // L17: tap targets, with the area .tap adds through ::before.
  const interactive = document.querySelectorAll(
    "a[href], button:not(:disabled), input:not([type='hidden']), select, textarea, summary, " +
      "[role='button'], [tabindex]:not([tabindex='-1'])",
  )
  const runningText = ["P", "LI", "DD", "TD", "FIGCAPTION", "BLOCKQUOTE"]
  const targets = [...interactive]
    .filter((el) => isVisible(el))
    .map((el) => {
      const r = el.getBoundingClientRect()
      let width = r.width
      let height = r.height
      const before = getComputedStyle(el, "::before")
      if (before.content !== "none" && before.position === "absolute") {
        const [top, right, bottom, left] = [
          before.top,
          before.right,
          before.bottom,
          before.left,
        ].map(px)
        if (![top, right, bottom, left].some(Number.isNaN)) {
          width = Math.max(width, r.width - left - right)
          height = Math.max(height, r.height - top - bottom)
        }
      }
      let block = el.parentElement
      while (block && getComputedStyle(block).display === "inline") block = block.parentElement
      const inline =
        getComputedStyle(el).display === "inline" &&
        block &&
        runningText.includes(block.tagName) &&
        textOf(block).length - textOf(el).length > 15
      return { what: describe(el), width: Math.round(width), height: Math.round(height), inline }
    })

  return {
    overflow,
    pageBackground,
    bands,
    type,
    blocks,
    images,
    firstScreen: firstScreenCheck,
    targets,
  }
}

// ------------------------------------------------------------------------------------------------
// The rules, applied to what was measured.

function judge(m, { path, width, height }) {
  const fails = []
  const warns = []
  const fail = (rule, text) => fails.push(`${rule}  ${text}`)
  const warn = (rule, text) => warns.push(`${rule}  ${text}`)

  if (m.overflow.pageWidth > m.overflow.screenWidth + 1) {
    fail(
      "L1",
      `page is ${m.overflow.pageWidth}px wide on a ${m.overflow.screenWidth}px screen` +
        (m.overflow.culprits.length ? `: ${m.overflow.culprits.join("; ")}` : ""),
    )
  }

  // White bands may follow each other (L6 asks for a tight band or a seam there, checked by eye).
  for (let i = 1; i < m.bands.length; i++) {
    const [a, b] = [m.bands[i - 1], m.bands[i]]
    if (a.background === b.background && a.background !== m.pageBackground) {
      fail("L6", `bands "${a.name}" and "${b.name}" touch with the same background ${a.background}`)
    }
  }

  const { h1Size, h2Size, largestOther } = m.type
  if (h1Size && largestOther && largestOther.size > h1Size + 0.5) {
    fail("L7", `h1 is ${h1Size}px, smaller than ${largestOther.what} at ${largestOther.size}px`)
  } else if (h1Size && h2Size && width >= 640 && h1Size < 1.25 * h2Size - 0.5) {
    warn("L7", `h1 is ${h1Size}px, less than 1.25 × the h2 (${h2Size}px)`)
  }

  for (const block of m.blocks) {
    if (block.lines < 2 || block.fontSize > 24) continue
    if (block.longest > 75) {
      fail("L10", `${block.longest} characters per line (max 75) in ${block.what}`)
    }
    // The minimum is about narrow columns, a layout choice from 640px; on a phone the screen
    // decides, and large lead text naturally has fewer characters.
    if (width >= 640 && block.fontSize <= 20 && block.lines >= 3 && block.median < 35) {
      fail("L10", `${block.median} characters per line (min 35) in ${block.what}`)
    }
  }

  for (const image of m.images) {
    if (!image.reserved) fail("L11", `${image.what} reserves no space (width/height or aspect-*)`)
    if (!image.small && !imageRatios.some((r) => Math.abs(image.ratio / r - 1) < 0.04)) {
      warn("L11", `${image.what} is shown at ${image.ratio.toFixed(2)}:1, not a spec ratio`)
    }
  }

  if (path === "/" && referenceScreens.includes(`${width}x${height}`)) {
    if (m.firstScreen.missing.length) {
      fail("L13", `first screen does not show: ${m.firstScreen.missing.join(", ")}`)
    }
    if (!m.firstScreen.buttonInside) {
      fail(
        "L13",
        `main button ${m.firstScreen.button ?? "(none)"} is not entirely in the first screen`,
      )
    }
  }

  const minimum = width < 1024 ? 44 : 24
  const small = m.targets.filter(
    (t) => !t.inline && (t.width < minimum - 0.5 || t.height < minimum - 0.5),
  )
  for (const target of small) {
    fail("L17", `${target.what} is ${target.width} × ${target.height}px (min ${minimum})`)
  }

  return { fails, warns }
}

// ------------------------------------------------------------------------------------------------

let server
let base = options.url?.replace(/\/$/, "")
if (!base) {
  const dist = join(root, "dist")
  if (!existsSync(join(dist, "index.html")))
    stop("no build found in dist/. Run `npm run build` first.")
  server = await serve(dist)
  base = `http://127.0.0.1:${server.address().port}`
}

mkdirSync(outDir, { recursive: true })
const browser = await launchBrowser()
const firstScreenPatterns = firstScreenMustShow.map(({ label, pattern }) => ({
  label,
  source: pattern.source,
  flags: pattern.flags,
}))
const report = []
let failCount = 0
let warnCount = 0

console.log(
  `Layout check: ${options.url ? base : "dist/"}, ${options.motion ? "with motion" : "reduce motion"}, ` +
    `${pages.length} pages × ${widths.length} widths\n`,
)

try {
  for (const path of pages) {
    for (const width of widths) {
      const height = heights[width] ?? 900
      const context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        reducedMotion: options.motion ? "no-preference" : "reduce",
      })
      const page = await context.newPage()
      const response = await page
        .goto(base + path, { waitUntil: "networkidle" })
        .catch((error) => stop(`cannot open ${base + path}: ${error.message.split("\n")[0]}`))
      if (!response?.ok()) stop(`${base + path} answered ${response?.status() ?? "nothing"}`)
      await page.evaluate(() => document.fonts.ready)
      if (options.motion) await page.waitForTimeout(3800)

      const name = `${path.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home"}-w${width}`
      await page.screenshot({ path: join(outDir, `${name}-fold.png`) })
      // Scroll through once so lazy images load, then back to the top for the full page.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
          window.scrollTo(0, y)
          await new Promise((done) => setTimeout(done, 60))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForLoadState("networkidle")
      await page.screenshot({ path: join(outDir, `${name}-full.png`), fullPage: true })

      // Measure at the top of the page, as a visitor arrives.
      const measured = await page.evaluate(measure, { firstScreenPatterns })
      const { fails, warns } = judge(measured, { path, width, height })
      failCount += fails.length
      warnCount += warns.length
      report.push({ path, width, height, fails, warns, measured })

      const status = fails.length ? "✗" : warns.length ? "!" : "✓"
      console.log(`${status} ${path} @ ${width}×${height}`)
      for (const line of fails) console.log(`    ✗ ${line}`)
      for (const line of warns) console.log(`    ! ${line}`)
      await context.close()
    }
  }
} finally {
  await browser.close()
  server?.close()
}

writeFileSync(join(outDir, "report.json"), JSON.stringify(report, null, 2))

// The same break usually shows at several widths: sum up per rule and page.
const perRule = new Map()
for (const { path, width, fails } of report) {
  for (const line of fails) {
    const key = `${line.split(" ")[0]} ${path}`
    const entry = perRule.get(key) ?? { count: 0, widths: new Set() }
    entry.count++
    entry.widths.add(width)
    perRule.set(key, entry)
  }
}
if (perRule.size) {
  console.log("\nPer rule and page:")
  const ruleNumber = (key) => Number.parseInt(key.slice(1), 10)
  const sorted = [...perRule].sort(
    ([a], [b]) => ruleNumber(a) - ruleNumber(b) || a.localeCompare(b),
  )
  for (const [key, { count, widths: at }] of sorted) {
    console.log(`  ${key.padEnd(18)} ${String(count).padStart(3)} × at ${[...at].join(", ")}px`)
  }
}

const where = relative(process.cwd(), outDir) || "."
console.log(
  `\n${failCount} failed (MUST), ${warnCount} warning${warnCount === 1 ? "" : "s"}. ` +
    `Screenshots and report.json: ${where}/`,
)
process.exit(failCount ? 1 : 0)
