"use client"
import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

/**
 * Page-wide scroll motion (no visible output):
 * - [data-words]: headings reveal word by word as they enter the viewport;
 * - [data-reveal]: blocks fade up once.
 * Nothing moves for people who prefer reduced motion.
 */
export function PageMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const splits = gsap.utils.toArray<HTMLElement>("[data-words]").map((h) => {
        const s = SplitText.create(h, { type: "words", mask: "words" })
        gsap.from(s.words, { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.05, scrollTrigger: { trigger: h, start: "top 85%", once: true } })
        return s
      })
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 28 })
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }),
      })
      return () => splits.forEach((s) => s.revert())
    })
    return () => mm.revert()
  }, [])
  return null
}
