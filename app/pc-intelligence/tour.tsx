"use client"
import { useState } from "react"

const TABS = [
  { id: "overview", label: "Overview", title: "Your PC, in plain words", text: "One verdict tells you whether anything needs attention and what to do next: a drive that is almost full, programs slowing your start-up, missing updates.", img: "1-overview.png", alt: "PC Intelligence overview showing a plain-words health verdict and live usage" },
  { id: "cleanup", label: "Cleanup", title: "Cleanup you can undo", text: "Safe items are recommended and explained. Everything you clean moves to a quarantine first, so one click puts it back where it was.", img: "2-cleanup.png", alt: "Cleanup page with recommended, explained items" },
  { id: "agents", label: "AI agents", title: "Claude Code, Codex, Cursor", text: "See what each AI coding agent stores and which parts are safe to clean. Memory, settings and sign-in are always protected.", img: "3-ai-agents.png", alt: "AI Agents page listing what Claude Code, Codex and Cursor store" },
  { id: "review", label: "Your choice", title: "Your files stay your call", text: "Old sessions, downloads and leftover worktrees are only offered for you to pick, and a worktree only if Git shows no unsaved work.", img: "4-review.png", alt: "Review list of old agent sessions and worktrees" },
]

export function ProductTour() {
  const [active, setActive] = useState(TABS[0].id)
  const t = TABS.find((x) => x.id === active) ?? TABS[0]
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[140px_minmax(0,1.9fr)_minmax(0,1fr)]">
      <div role="tablist" aria-label="Product tour" className="flex gap-1 overflow-x-auto lg:flex-col">
        {TABS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === active}
            aria-controls="tour-panel"
            onClick={() => setActive(x.id)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-left text-[14px] transition-colors ${x.id === active ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}
          >
            <span aria-hidden className={`size-1.5 rounded-full ${x.id === active ? "bg-[var(--ink)]" : "bg-transparent"}`} />
            {x.label}
          </button>
        ))}
      </div>
      <figure id="tour-panel" role="tabpanel" className="overflow-hidden rounded-[20px] border border-[var(--line)] bg-white shadow-[0_30px_80px_rgba(22,22,20,0.10)]">
        <img key={t.img} src={`/pc-intelligence/screenshots/${t.img}`} alt={t.alt} width={1920} height={1080} className="w-full" />
      </figure>
      <div>
        <h3 className="title text-[34px] md:text-[44px]">{t.title}</h3>
        <p className="lede mt-5">{t.text}</p>
      </div>
    </div>
  )
}
