"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  { word: "Overview", title: "Your PC, in plain words", text: "One verdict tells you whether anything needs attention and what to do next: a drive that is almost full, programs slowing your start-up, missing updates.", tag: "Health · storage · performance at a glance", img: "1-overview.png", alt: "PC Intelligence overview showing a plain-words health verdict and live usage" },
  { word: "Health", title: "A health score you can check", text: "Disk health, SSD and battery wear, throttling, stability, free space, updates and security — every finding shows the measurements behind it, and nothing is changed for you.", tag: "Diagnostics · 20 checks with evidence", img: "6-diagnostics.png", alt: "Diagnostics page with a health score, recommendations and hardware checks" },
  { word: "Cleanup", title: "Cleanup you can undo", text: "Safe items are recommended and explained. Everything you clean moves to a quarantine first, so one click puts it back where it was.", tag: "Temp files · browser caches · crash dumps", img: "2-cleanup.png", alt: "Cleanup page with recommended, explained items" },
  { word: "Storage", title: "See what fills your drive", text: "Scan a drive or a folder: space by file type and age, the largest folders and files, temporary files, old installers and exact duplicates.", tag: "Storage analysis · duplicate finder", img: "5-storage.png", alt: "Storage page with space by file type and by last modified date" },
  { word: "Speed", title: "What is slowing it down", text: "Processor, memory, disk and network over time, the programs using your PC right now, and Quiet mode to close what you don't need.", tag: "Performance · Quiet mode", img: "7-performance.png", alt: "Performance page with live usage and the programs using the PC" },
  { word: "Agents", title: "Claude Code, Codex, Cursor", text: "See what each AI coding agent stores and which parts are safe to clean. Old sessions and leftover worktrees are only offered for you to pick; memory, settings and sign-in are always protected.", tag: "AI coding agents · developer caches", img: "3-ai-agents.png", alt: "AI Agents page listing what Claude Code, Codex and Cursor store" },
]

/** Product tour as cards that stack while you scroll (each card slides over the previous one). */
export function ProductTour() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el)
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        gsap.to(card, {
          scale: 0.94,
          filter: "brightness(0.985)",
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 12%", scrub: true },
        })
      })
      gsap.utils.toArray<HTMLElement>("[data-shot]", el).forEach((shot) =>
        gsap.fromTo(shot, { y: 40 }, { y: -20, ease: "none", scrollTrigger: { trigger: shot, start: "top bottom", end: "bottom top", scrub: true } }),
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <div ref={root} className="space-y-6 md:space-y-0">
      {CARDS.map((c, i) => (
        <article
          key={c.word}
          data-card
          className="card relative overflow-hidden md:sticky md:min-h-[78vh] md:origin-top"
          style={{ top: `calc(84px + ${i * 22}px)`, zIndex: i + 1 }}
        >
          <span aria-hidden className="pointer-events-none absolute -right-4 -top-6 select-none text-[clamp(90px,14vw,200px)] font-normal leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--line)]">
            {c.word}
          </span>
          <div className="relative grid items-center gap-10 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:p-12">
            <div>
              <p className="text-[13px] text-[var(--muted)]">{c.tag}</p>
              <h3 className="title mt-3 text-[36px] md:text-[52px]">{c.title}</h3>
              <p className="lede mt-5 max-w-md">{c.text}</p>
            </div>
            <figure data-shot className="overflow-hidden rounded-[16px] border border-[var(--line)] bg-white shadow-[0_30px_80px_rgba(22,22,20,0.12)]">
              <div className="flex items-center gap-1.5 border-b border-[var(--line)] bg-[#f3efe9] px-3 py-2" aria-hidden>
                <span className="size-2.5 rounded-full bg-[#e3ddd4]" /><span className="size-2.5 rounded-full bg-[#e3ddd4]" /><span className="size-2.5 rounded-full bg-[#e3ddd4]" />
                <span className="ml-3 text-[11px] text-[var(--muted)]">PC Intelligence — {c.word}</span>
              </div>
              <img src={`/pc-intelligence/screenshots/${c.img}`} alt={c.alt} width={1920} height={1080} loading="lazy" className="w-full" />
            </figure>
          </div>
        </article>
      ))}
    </div>
  )
}
