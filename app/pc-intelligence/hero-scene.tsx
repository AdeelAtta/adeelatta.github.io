"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { PRICE, STORE_URL } from "./content"

gsap.registerPlugin(ScrollTrigger, SplitText)

/** Example items: what a cleanup picks up (moves) and what it always leaves alone (stays). */
const ITEMS: { label: string; mb?: number; x: number; y: number }[] = [
  { label: "Temporary files", mb: 412, x: -40, y: -30 },
  { label: "Chrome cache", mb: 680, x: 38, y: -36 },
  { label: "npm cache", mb: 1229, x: -44, y: 10 },
  { label: "Crash dumps", mb: 96, x: 42, y: 4 },
  { label: "Old Codex sessions", mb: 310, x: -30, y: 38 },
  { label: "Gradle caches", mb: 540, x: 30, y: 40 },
  { label: "Documents", x: -26, y: -44 },
  { label: "Passwords", x: 30, y: 24 },
]
const TOTAL_MB = ITEMS.reduce((s, i) => s + (i.mb ?? 0), 0)
const fmt = (mb: number) => (mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`)

export function HeroScene() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
      (ctx) => {
        const { motion } = ctx.conditions as { motion: boolean }
        const q = gsap.utils.selector(el)
        const counter = q("[data-counter]")[0] as HTMLElement
        if (!motion) {
          gsap.set(q("[data-move]"), { autoAlpha: 0 })
          gsap.set(q("[data-restore]"), { autoAlpha: 1, y: 0 })
          counter.textContent = fmt(TOTAL_MB)
          return
        }
        gsap.set(q("[data-restore]"), { y: 16 })
        // Intro: headline words rise, then everything settles in.
        const split = SplitText.create(q("[data-split]"), { type: "words", mask: "words" })
        gsap.timeline()
          .from(split.words, { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.06 })
          .from(q("[data-intro]"), { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.08 }, "-=0.5")
          .from(q(".orb"), { scale: 0.6, autoAlpha: 0, duration: 1.2, ease: "expo.out" }, "-=0.6")
          .from(q("[data-item]"), { autoAlpha: 0, scale: 0.8, duration: 0.5, stagger: 0.05 }, "-=0.8")

        // Ambient: particles drift up, items bob gently.
        q("[data-spark]").forEach((s) =>
          gsap.to(s, { y: gsap.utils.random(-140, -60), x: gsap.utils.random(-30, 30), autoAlpha: 0, duration: gsap.utils.random(3, 6), repeat: -1, delay: gsap.utils.random(0, 4), ease: "sine.out" }),
        )
        const bob = gsap.to(q("[data-item]"), { y: "+=8", duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.3, from: "random" } })

        // Scroll to clean: items that are safe to clean fly into the quarantine orb.
        const count = { mb: 0 }
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: q("[data-stage]")[0], start: "top top", end: "+=1600", scrub: 0.8, pin: true, onEnter: () => bob.pause(), onLeaveBack: () => bob.resume() },
        })
        tl.to(q("[data-hint]"), { autoAlpha: 0, duration: 0.2 })
          .to(q("[data-move]"), { left: "50%", top: "50%", scale: 0.15, autoAlpha: 0, stagger: 0.12, duration: 1 }, 0)
          .to(count, { mb: TOTAL_MB, duration: 1.6, onUpdate: () => { counter.textContent = fmt(count.mb) } }, 0)
          .to(q(".orb"), { scale: 1.12, duration: 1.6 }, 0)
          .to(q("[data-stay]"), { boxShadow: "0 0 0 2px rgba(22,22,20,0.9), 0 10px 30px rgba(22,22,20,0.08)", duration: 0.4 }, 0.9)
          .to(q("[data-restore]"), { autoAlpha: 1, y: 0, duration: 0.5 }, 1.5)
          .to(q(".orb"), { scale: 1, duration: 0.6 }, 1.6)

        return () => split.revert()
      },
      el,
    )
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="-mt-[60px] bg-[var(--stone)]">
      <div data-stage className="relative flex h-[100svh] min-h-[560px] flex-col items-center overflow-hidden px-6 pb-6 pt-[clamp(84px,13vh,128px)] text-center">
        <p data-intro className="text-[14px] text-[var(--muted)]">The safe PC cleaner and health check for Windows 11 and 10</p>
        <h1 data-split className="display mx-auto mt-3 max-w-5xl" style={{ fontSize: "clamp(40px, min(9vh, 8vw), 96px)" }}>
          Free up space.
          <br />
          Undo anytime.
        </h1>
        <p data-intro className="lede mx-auto mt-[clamp(10px,2vh,18px)] max-w-xl !text-[var(--ink)]">
          See how your PC is doing in plain words, and clean it safely — everything you clean can be restored.
        </p>
        <div data-intro className="mt-[clamp(12px,2.5vh,24px)] flex flex-wrap items-center justify-center gap-3">
          <a href={STORE_URL} target="_blank" rel="noopener" className="btn-amber">
            <svg aria-hidden viewBox="0 0 23 23" className="size-4"><path fill="#f25022" d="M1 1h10v10H1z" /><path fill="#7fba00" d="M12 1h10v10H12z" /><path fill="#00a4ef" d="M1 12h10v10H1z" /><path fill="#ffb900" d="M12 12h10v10H12z" /></svg>
            Try it free for 30 days
          </a>
          <span className="text-[13px] text-[var(--muted)]">then {PRICE} once · all future updates included</span>
        </div>

        {/* The scene: example items around the quarantine orb */}
        <div className="relative mt-[clamp(8px,2vh,24px)] min-h-0 w-full max-w-5xl flex-1" aria-label="Example: a cleanup moves caches and temporary files into the quarantine; documents and passwords stay where they are.">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="orb" style={{ animation: "none", width: "min(300px, 58vw, 34vh)" }} aria-hidden />
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                data-spark
                aria-hidden
                className="absolute size-1 rounded-full bg-[var(--honey)]"
                style={{ left: `${10 + ((i * 37) % 80)}%`, top: `${40 + ((i * 23) % 50)}%`, opacity: 0.8 }}
              />
            ))}
          </div>
          {ITEMS.map((it) => (
            <div
              key={it.label}
              data-item
              {...(it.mb ? { "data-move": "" } : { "data-stay": "" })}
              className={`chip absolute -translate-x-1/2 -translate-y-1/2 ${it.mb ? "" : "!bg-[var(--ink)] !text-white"}`}
              style={{ left: `${50 + it.x}%`, top: `${50 + it.y}%` }}
            >
              {it.mb ? (
                <>{it.label} <span className="text-[var(--muted)]">· {fmt(it.mb)}</span></>
              ) : (
                <>🔒 {it.label} <span className="hidden opacity-70 sm:inline">· always protected</span></>
              )}
            </div>
          ))}
          <div data-restore className="chip invisible absolute left-[22%] top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 md:left-[18%]">
            ↺ Restore anything, anytime · back where it was
          </div>
        </div>

        <p className="mt-3 text-[15px]" aria-live="off">
          In the quarantine: <span data-counter className="tabular-nums font-medium">0 MB</span>
          <span className="text-[var(--muted)]"> · restorable · example</span>
        </p>
        <p data-hint className="mt-2 text-[12px] uppercase tracking-[0.18em] text-[var(--muted)]">Scroll to clean ↓</p>
      </div>
    </section>
  )
}
