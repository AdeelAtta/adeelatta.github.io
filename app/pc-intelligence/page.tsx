import type { Metadata } from "next"
import Link from "next/link"
import { BASE, FAQS, FEATURES, GUIDES, PRICE, PRODUCT, SITE, STORE_ID, STORE_URL, UPDATED } from "./content"
import { Breadcrumbs, Faq, JsonLd, StoreButton } from "./ui"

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
  other: { "msapplication-TileColor": "#141515", "ms-store-app-id": STORE_ID },
}

const SHOTS = [
  { src: "1-overview.png", alt: "Overview: whether the PC needs attention, in plain words" },
  { src: "2-cleanup.png", alt: "Cleanup: recommended items explained, everything goes to a restorable quarantine" },
  { src: "3-ai-agents.png", alt: "AI Agents: what Claude Code, Codex and Cursor store and what is safe to clean" },
  { src: "4-review.png", alt: "Review list: old agent sessions and worktrees offered only without uncommitted work" },
]

export default function PcIntelligencePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 md:py-24">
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
              screenshot: SHOTS.map((s) => `${BASE}/screenshots/${s.src}`),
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

      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "PC Intelligence" }]} />

      <section className="mt-8">
        <p className="font-sans text-[13px] font-semibold uppercase tracking-wider text-accent">Windows 11 & 10 · Microsoft Store</p>
        <h1 className="mt-3 font-sans text-[38px] font-semibold leading-tight tracking-tight text-text-primary md:text-[52px]">
          Free up space on your PC safely — <span className="text-accent">cleanup you can undo</span>
        </h1>
        <p className="mt-5 max-w-3xl text-[18px] leading-relaxed text-text-secondary">
          <strong className="text-text-primary">PC Intelligence</strong> is a Windows app that explains how your PC is doing in plain words, shows what fills
          your disk or slows it down, and cleans safely: every item is explained, your documents, photos and passwords are never offered, and everything it
          cleans goes to a quarantine first so you can restore it with one click.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <StoreButton />
          <span className="font-sans text-[14px] text-text-secondary">
            Free for 30 days, then {PRICE} once — no subscription, all future updates included.
          </span>
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2" aria-label="Screenshots">
        {SHOTS.map((s) => (
          <figure key={s.src} className="overflow-hidden rounded-xl border border-border bg-bg-card">
            <img src={`/pc-intelligence/screenshots/${s.src}`} alt={s.alt} width={1920} height={1080} loading="lazy" className="w-full" />
            <figcaption className="px-4 py-2 font-sans text-[13px] text-text-secondary">{s.alt}</figcaption>
          </figure>
        ))}
      </section>

      <section className="mt-16">
        <h2 className="font-sans text-[28px] font-semibold text-text-primary">What PC Intelligence does</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-bg-card p-5">
              <h3 className="font-sans text-[16px] font-semibold text-text-primary">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-sans text-[28px] font-semibold text-text-primary">How safe cleanup works</h2>
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-[16px] leading-relaxed text-text-secondary">
          <li><strong className="text-text-primary">Search changes nothing.</strong> PC Intelligence looks in known temporary, cache and download locations and explains every result.</li>
          <li><strong className="text-text-primary">You choose.</strong> Safe items are recommended; your own files (old downloads, duplicates, agent sessions) are only offered for you to pick.</li>
          <li><strong className="text-text-primary">Checked again, then moved.</strong> Right before moving, every item is re-checked; anything changed, in use or protected is skipped.</li>
          <li><strong className="text-text-primary">Restore any time.</strong> Items wait in the quarantine; restore them, or delete them permanently to free the space. Nothing is deleted automatically.</li>
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="font-sans text-[28px] font-semibold text-text-primary">PC Intelligence compared with Windows' built-in tools</h2>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] font-sans text-[14px]">
            <thead className="bg-bg-card text-left text-text-primary">
              <tr><th className="p-3">Feature</th><th className="p-3">PC Intelligence</th><th className="p-3">Disk Cleanup / Storage Sense</th></tr>
            </thead>
            <tbody className="text-text-secondary">
              {[
                ["Undo a cleanup", "Yes — restorable quarantine", "No — deleted permanently"],
                ["Explains every item", "Yes — what it is and why it is safe", "Short category descriptions"],
                ["Browser caches (Chrome, Edge, Brave, Firefox)", "Yes", "Partly"],
                ["Developer caches (npm, pnpm, Cargo, Gradle, NuGet…)", "Yes", "No"],
                ["AI coding agents (Claude Code, Codex, Cursor)", "Yes", "No"],
                ["PC health verdict and performance history", "Yes", "No"],
              ].map(([a, b, c]) => (
                <tr key={a} className="border-t border-border"><td className="p-3 text-text-primary">{a}</td><td className="p-3">{b}</td><td className="p-3">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-sans text-[28px] font-semibold text-text-primary">Guides: free up space safely</h2>
        <p className="mt-2 text-[16px] text-text-secondary">Step-by-step answers, with the exact folders and commands — whether or not you use PC Intelligence.</p>
        <ul className="mt-5 grid gap-x-6 gap-y-2 md:grid-cols-2">
          {GUIDES.map((g) => (
            <li key={g.slug}><Link href={`/pc-intelligence/guides/${g.slug}`} className="font-sans text-[15px] text-text-primary underline-offset-2 hover:underline">{g.title}</Link></li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-sans text-[28px] font-semibold text-text-primary">Frequently asked questions</h2>
        <div className="mt-5"><Faq faqs={FAQS} /></div>
      </section>

      <section className="mt-16 rounded-xl border border-border bg-bg-card p-8 text-center">
        <h2 className="font-sans text-[26px] font-semibold text-text-primary">Try PC Intelligence free for 30 days</h2>
        <p className="mt-2 text-[16px] text-text-secondary">Then {PRICE} once. No account, no telemetry, all future updates included.</p>
        <div className="mt-5 flex justify-center"><StoreButton /></div>
        <p className="mt-5 font-sans text-[13px] text-text-muted">
          By <a href={SITE} className="underline">Adeel Atta</a> · <Link href="/pc-intelligence/privacy" className="underline">Privacy policy</Link> · Updated {UPDATED}
        </p>
      </section>
    </main>
  )
}
