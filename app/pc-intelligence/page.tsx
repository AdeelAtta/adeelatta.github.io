import type { Metadata } from "next"
import Link from "next/link"
import { BASE, FAQS, FEATURES, GUIDES, PRICE, PRODUCT, SITE, STORE_ID, STORE_URL, UPDATED } from "./content"
import { Faq, JsonLd, StoreButton } from "./ui"
import { ProductTour } from "./tour"

const TITLE = "PC Intelligence – Safe PC Cleaner for Windows 11 & 10 | Cleanup You Can Undo"
const DESC =
  "Free up disk space safely on Windows 11 and 10. PC Intelligence explains every item, protects your files, and puts everything it cleans in a restorable quarantine. 30-day free trial."

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "PC cleaner for Windows 11",
    "free up disk space Windows 11",
    "safe PC cleaner",
    "disk cleanup alternative",
    "temp file cleaner",
    "storage analyzer Windows",
    "startup programs manager",
    "developer cache cleaner",
    "clear npm cache",
    "Claude Code disk space",
  ],
  authors: [{ name: "Adeel Atta", url: SITE }],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  alternates: { canonical: BASE },
  openGraph: {
    title: "PC Intelligence – Safe Cleanup & PC Health for Windows",
    description: "Cleanup you can undo: every item explained, your files protected, everything restorable.",
    url: BASE,
    siteName: "PC Intelligence by Adeel Atta",
    locale: "en_US",
    type: "website",
    images: [{ url: `${BASE}/screenshots/1-overview.png`, width: 1920, height: 1080, alt: "PC Intelligence overview: PC health in plain words" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PC Intelligence – Safe Cleanup & PC Health",
    description: "Cleanup you can undo, for Windows 11 and 10.",
    images: [`${BASE}/screenshots/1-overview.png`],
  },
  other: { "ms-store-app-id": STORE_ID },
}

const SHOTS = ["1-overview.png", "2-cleanup.png", "3-ai-agents.png", "4-review.png"]

const DEV_TOOLS = ["npm", "pnpm", "Yarn", "pip", "uv", "Conda", "Gradle", "Maven", "NuGet", "Cargo", "Go", "Playwright", "VS Code", "Docker", "WSL"]
const AGENTS = ["Claude Code", "OpenAI Codex", "Cursor", "Gemini CLI", "Aider"]

function Chip({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`chip ${className}`}>{children}</div>
}

export default function PcIntelligencePage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              "@id": `${BASE}#app`,
              name: PRODUCT,
              alternateName: "PC Intelligence",
              applicationCategory: "UtilitiesApplication",
              applicationSubCategory: "Disk cleaner, PC health monitor",
              operatingSystem: "Windows 10, Windows 11",
              processorRequirements: "x64",
              url: BASE,
              downloadUrl: STORE_URL,
              installUrl: STORE_URL,
              softwareVersion: "1.5.0",
              dateModified: UPDATED,
              description: DESC,
              featureList: FEATURES.map((f) => `${f.title}: ${f.text}`),
              screenshot: SHOTS.map((s) => `${BASE}/screenshots/${s}`),
              offers: { "@type": "Offer", price: "4.99", priceCurrency: "USD", availability: "https://schema.org/InStock", url: STORE_URL, description: "One-time purchase after a 30-day free trial; all future updates included." },
              author: { "@type": "Person", "@id": `${SITE}#person`, name: "Adeel Atta", url: SITE },
              publisher: { "@id": `${SITE}#person` },
            },
            { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Adeel Atta", item: SITE },
                { "@type": "ListItem", position: 2, name: "PC Intelligence", item: BASE },
              ],
            },
          ],
        }}
      />

      {/* ── Hero: the quarantine orb ── */}
      <section className="-mt-[60px] overflow-hidden bg-[var(--stone)] px-6 pb-28 pt-40 text-center md:pt-44">
        <p className="text-[14px] text-[var(--muted)]">PC Intelligence · safe cleanup & PC health for Windows 11 and 10</p>
        <h1 className="display mx-auto mt-5 max-w-5xl text-[44px] sm:text-[80px] lg:text-[104px]">
          Free up space.
          <br />
          Undo anytime.
        </h1>
        <p className="lede mx-auto mt-7 max-w-xl !text-[19px] !text-[var(--ink)]">
          Every item explained, your files protected, and everything you clean kept in a quarantine you can restore from with one click.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <StoreButton label="Try it free for 30 days" />
          <Link href="#tour" className="btn-ghost">See how it works</Link>
        </div>
        <p className="mt-4 text-[13px] text-[var(--muted)]">Then {PRICE} once · no subscription · all future updates included</p>

        <div className="relative mx-auto mt-20 flex max-w-4xl justify-center">
          <div className="orb" aria-hidden />
          <Chip className="float-a absolute left-0 top-6 hidden md:block">✓ 84 MB moved to quarantine</Chip>
          <Chip className="float-b absolute right-0 top-16 hidden md:block">↺ Restored 12 items to where they were</Chip>
          <Chip className="float-c absolute bottom-10 left-6 hidden md:block">Documents · always protected</Chip>
          <Chip className="float-a absolute bottom-2 right-8 hidden md:block">npm cache · 1.2 GB · safe to clean</Chip>
          <span className="sr-only">PC Intelligence keeps everything it cleans in a restorable quarantine.</span>
        </div>
      </section>

      {/* ── Statement ── */}
      <section className="mx-auto max-w-6xl px-6 pt-28">
        <h2 className="title max-w-4xl text-[40px] md:text-[60px]">See what fills your PC, understand it, and clean it without the fear of deleting the wrong thing.</h2>
      </section>

      {/* ── Product tour ── */}
      <section id="tour" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-28">
        <h2 className="title text-[44px] md:text-[72px]">Product tour</h2>
        <div className="mt-14"><ProductTour /></div>
      </section>

      {/* ── Why ── */}
      <section className="mx-auto max-w-6xl px-6 pt-36">
        <h2 className="title text-center text-[44px] md:text-[72px]">Why PC Intelligence?</h2>

        <div className="mt-20 grid items-center gap-12 md:grid-cols-2">
          <div>
            <h3 className="title text-[36px] md:text-[48px]">Undo anything</h3>
            <p className="lede mt-5 max-w-md">
              Other cleaners delete. PC Intelligence moves what you clean into a quarantine on the same drive, re-checks every item right before it moves,
              and lets you restore anything to its original place. Nothing is ever deleted automatically.
            </p>
          </div>
          <div className="relative flex min-h-[260px] flex-col items-center justify-center gap-3">
            <Chip className="float-a w-full max-w-sm">✓ Moved 6 items (84 MB) to quarantine</Chip>
            <Chip className="float-b w-full max-w-sm translate-x-6">⏸ 1 skipped · file in use</Chip>
            <Chip className="float-c w-full max-w-sm -translate-x-4">↺ Restore all · back where they were</Chip>
          </div>
        </div>

        <div className="mt-28 grid items-center gap-12 md:grid-cols-2">
          <div className="card order-2 p-6 md:order-1">
            <p className="text-[13px] text-[var(--muted)]">Recommended · safe to clean</p>
            <p className="mt-2 text-[18px]">Your temporary files</p>
            <p className="mt-1 font-mono text-[13px] text-[var(--muted)]">%LOCALAPPDATA%\Temp · 42.9 MB</p>
            <div className="my-4 h-px bg-[var(--line)]" />
            <p className="text-[15px] leading-relaxed text-[var(--muted)]">Programs put short-lived working files here. Anything still in use is locked and skipped automatically.</p>
          </div>
          <div className="order-1 md:order-2">
            <h3 className="title text-[36px] md:text-[48px]">Every item explained</h3>
            <p className="lede mt-5 max-w-md">
              What it is, where it lives, how big it is and why it is safe, before you decide. Your documents, photos, passwords, browser history and code are never offered.
            </p>
          </div>
        </div>

        <div className="panel-dark mt-28 grid items-center gap-12 p-8 md:grid-cols-2 md:p-14">
          <div className="flex flex-wrap gap-2">
            {[...AGENTS, ...DEV_TOOLS].map((t) => (
              <span key={t} className="rounded-full bg-white/10 px-3 py-1.5 text-[13.5px] text-[#f3efe8]">{t}</span>
            ))}
          </div>
          <div>
            <h3 className="title text-[36px] text-white md:text-[48px]">Built for developers and AI agents</h3>
            <p className="mt-5 max-w-md text-[18px] leading-relaxed text-[#c9c3b9]">
              Reclaim gigabytes from package caches, old build folders, old Claude Code and Codex sessions and leftover Cursor worktrees. Memory, settings and
              sign-in stay protected; a worktree is offered only when Git shows no unsaved work.
            </p>
          </div>
        </div>

        <div className="mt-28 grid gap-10 border-t border-[var(--line)] pt-12 md:grid-cols-3">
          {[
            ["Private", "No account, no telemetry, no internet connection. Open source."],
            ["Safe", "A restorable quarantine, and every item re-checked right before it moves."],
            ["Fair", `${PRICE} once after a 30-day free trial. All future updates included.`],
          ].map(([h, p]) => (
            <div key={h}>
              <h3 className="title text-[30px]">{h}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How cleanup works (a real sequence) ── */}
      <section className="mx-auto max-w-6xl px-6 pt-36">
        <h2 className="title text-[44px] md:text-[64px]">How cleanup works</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {[
            ["Search", "Looks in known temporary, cache and download folders. Searching changes nothing."],
            ["Choose", "Safe items are recommended. Your own files are only offered for you to pick."],
            ["Move", "Each item is checked again, then moved to the quarantine. Anything in use is skipped."],
            ["Restore or free", "Put anything back, or delete it permanently to free the space."],
          ].map(([h, p], i) => (
            <li key={h} className="border-t border-[var(--ink)] pt-4">
              <p className="text-[13px] text-[var(--muted)]">Step {i + 1}</p>
              <h3 className="mt-1 text-[22px] tracking-tight">{h}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Compared ── */}
      <section className="mx-auto max-w-6xl px-6 pt-36">
        <h2 className="title text-[44px] md:text-[64px]">Compared with Windows' built-in tools</h2>
        <div className="card mt-10 overflow-x-auto">
          <table className="w-full min-w-[560px] text-[15px]">
            <thead className="text-left">
              <tr className="border-b border-[var(--line)]"><th className="p-4 font-normal text-[var(--muted)]">What you get</th><th className="p-4 font-medium">PC Intelligence</th><th className="p-4 font-normal text-[var(--muted)]">Disk Cleanup / Storage Sense</th></tr>
            </thead>
            <tbody>
              {[
                ["Undo a cleanup", "Yes — restorable quarantine", "No — deleted permanently"],
                ["Explains every item", "What it is and why it is safe", "Short category descriptions"],
                ["Browser caches (Chrome, Edge, Brave, Firefox)", "Yes", "Partly"],
                ["Developer caches (npm, pnpm, Cargo, Gradle, NuGet…)", "Yes", "No"],
                ["AI coding agents (Claude Code, Codex, Cursor)", "Yes", "No"],
                ["PC health verdict and performance history", "Yes", "No"],
              ].map(([a, b, c]) => (
                <tr key={a} className="border-b border-[var(--line)] last:border-0"><td className="p-4">{a}</td><td className="p-4">{b}</td><td className="p-4 text-[var(--muted)]">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Guides ── */}
      <section className="mx-auto max-w-6xl px-6 pt-36">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="title text-[44px] md:text-[64px]">Guides</h2>
          <Link href="/pc-intelligence/guides" className="btn-ghost">All guides →</Link>
        </div>
        <p className="lede mt-4 max-w-2xl">Free up space on Windows safely — the exact folders and commands, whether or not you use PC Intelligence.</p>
        <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/pc-intelligence/guides/${g.slug}`} className="card block h-full p-5 transition-shadow hover:shadow-[0_14px_40px_rgba(22,22,20,0.08)]">
                <span className="text-[12.5px] text-[var(--muted)]">{g.tool}</span>
                <span className="mt-1 block text-[16px] leading-snug">{g.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-6 pt-36">
        <h2 className="title text-[44px] md:text-[64px]">Frequently asked questions</h2>
        <div className="mt-10"><Faq faqs={FAQS} /></div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto mt-36 max-w-6xl px-6">
        <div className="rounded-[28px] bg-[var(--stone)] px-6 py-20 text-center">
          <h2 className="display text-[48px] md:text-[80px]">Get your space back.</h2>
          <p className="lede mx-auto mt-5 max-w-lg">Free for 30 days, then {PRICE} once. No account, no telemetry, all future updates included.</p>
          <div className="mt-8 flex justify-center"><StoreButton label="Get it from the Microsoft Store" /></div>
        </div>
      </section>
    </main>
  )
}
