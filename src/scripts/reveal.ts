// Scroll animations, after fairsite.ch: elements come in once as they scroll into view.
//
//   data-reveal           rises a little and fades in
//   data-reveal="fade"    only fades in
//   data-reveal="blur"    comes into focus from a soft blur (key places only)
//   data-reveal="split"   a heading, word by word, each word rising from an invisible line
//   data-stagger          the element's children come in one after another
//   data-delay="120"      extra delay in ms
//
// The styles live in global.css and only apply under html.js, which the layout sets in the head.
// Without JavaScript, or when the visitor asks for reduced motion, everything is simply visible.
import { prefersReducedMotion } from "@/scripts/reduced-motion"

/** Wraps every word of a heading in <span class="w"><i style="--i: n">word</i></span>. Elements
 *  inside (the italic <em>) are kept and walked into; SVGs are left alone. Screen readers get the
 *  whole heading as its aria-label and skip the single words. */
function splitWords(heading: HTMLElement) {
  if (heading.dataset.split) return
  heading.dataset.split = "1"

  if (!heading.hasAttribute("aria-label")) {
    const copy = heading.cloneNode(true) as HTMLElement
    copy.querySelectorAll("svg").forEach((svg) => svg.remove())
    heading.setAttribute("aria-label", (copy.textContent ?? "").replace(/\s+/g, " ").trim())
  }

  let index = 0
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment()
        for (const part of (child.textContent ?? "").split(/(\s+)/)) {
          if (!part) continue
          if (/^\s+$/.test(part)) {
            fragment.append(document.createTextNode(part))
            continue
          }
          const word = document.createElement("span")
          word.className = "w"
          word.setAttribute("aria-hidden", "true")
          const inner = document.createElement("i")
          inner.textContent = part
          inner.style.setProperty("--i", String(index++))
          word.append(inner)
          fragment.append(word)
        }
        child.replaceWith(fragment)
      } else if (child instanceof HTMLElement) {
        walk(child)
      }
    }
  }
  walk(heading)
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add("is-in")
      observer.unobserve(entry.target)
    }
  },
  { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
)

export function reveal(scope: ParentNode = document) {
  if (!prefersReducedMotion.matches) {
    scope.querySelectorAll<HTMLElement>('[data-reveal="split"]').forEach(splitWords)
  }
  scope.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
    ;[...parent.children].forEach((child, i) =>
      (child as HTMLElement).style.setProperty("--i", String(i)),
    )
  })
  scope
    .querySelectorAll<HTMLElement>("[data-reveal], [data-stagger], [data-draw]")
    .forEach((el) => {
      if (el.dataset.delay) el.style.setProperty("--d", `${el.dataset.delay}ms`)
      observer.observe(el)
    })
}

/** A thin sage thread across the top of the page shows how far down the visitor has read. */
export function scrollThread() {
  const thread = document.createElement("div")
  thread.className = "scroll-thread"
  thread.setAttribute("aria-hidden", "true")
  document.body.prepend(thread)

  let queued = false
  const update = () => {
    queued = false
    const max = document.documentElement.scrollHeight - innerHeight
    const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
    thread.style.transform = `scaleX(${progress.toFixed(4)})`
  }
  addEventListener(
    "scroll",
    () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(update)
      }
    },
    { passive: true },
  )
  addEventListener("resize", update)
  update()
}
