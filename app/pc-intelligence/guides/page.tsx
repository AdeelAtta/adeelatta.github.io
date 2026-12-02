import type { Metadata } from "next"
import Link from "next/link"
import { BASE, GUIDES, SITE } from "../content"
import { Breadcrumbs, JsonLd, StoreButton } from "../ui"

export const metadata: Metadata = {
  title: "Free Up Disk Space on Windows: Safe Cleanup Guides | PC Intelligence",
  description:
    "Step-by-step guides to clear npm, pip, Gradle, Cargo, NuGet and browser caches, temp files, and Claude Code, Codex and Cursor data on Windows — safely.",
  alternates: { canonical: `${BASE}/guides` },
  robots: { index: true, follow: true },
  openGraph: { title: "Safe cleanup guides for Windows", url: `${BASE}/guides`, type: "website", siteName: "PC Intelligence by Adeel Atta" },
}

const GROUPS: { name: string; tools: string[] }[] = [
  { name: "Windows and browsers", tools: ["Windows", "Chrome, Edge, Brave"] },
  { name: "AI coding agents", tools: ["Claude Code", "OpenAI Codex CLI", "Cursor"] },
  { name: "JavaScript and web", tools: ["npm", "pnpm", "Yarn", "Project build output", "Playwright"] },
  { name: "Python", tools: ["pip", "uv", "Conda"] },
  { name: "Java, .NET, Rust and Go", tools: ["Gradle", "NuGet", "Cargo (Rust)", "Go"] },
]

export default function GuidesPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Safe cleanup guides for Windows",
              url: `${BASE}/guides`,
              hasPart: GUIDES.map((g) => ({ "@type": "HowTo", name: g.title, url: `${BASE}/guides/${g.slug}` })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Adeel Atta", item: SITE },
                { "@type": "ListItem", position: 2, name: "PC Intelligence", item: BASE },
                { "@type": "ListItem", position: 3, name: "Guides", item: `${BASE}/guides` },
              ],
            },
          ],
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "PC Intelligence", href: "/pc-intelligence" }, { name: "Guides" }]} />
      <h1 className="mt-8 font-sans text-[36px] font-semibold leading-tight text-text-primary md:text-[44px]">Free up disk space on Windows — safely</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-text-secondary">
        Each guide answers one question: where the files are, whether they are safe to delete, the exact command or setting, and what is never touched.
        The folders and safety verdicts are the same ones PC Intelligence uses.
      </p>
      {GROUPS.map((grp) => {
        const list = GUIDES.filter((g) => grp.tools.includes(g.tool))
        return list.length === 0 ? null : (
          <section key={grp.name} className="mt-10">
            <h2 className="font-sans text-[22px] font-semibold text-text-primary">{grp.name}</h2>
            <ul className="mt-3 space-y-3">
              {list.map((g) => (
                <li key={g.slug}>
                  <Link href={`/pc-intelligence/guides/${g.slug}`} className="font-sans text-[16px] font-medium text-text-primary underline-offset-2 hover:underline">{g.title}</Link>
                  <p className="text-[14px] text-text-secondary">{g.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      <div className="mt-14 rounded-xl border border-border bg-bg-card p-6">
        <p className="text-[16px] text-text-secondary">Prefer one click? PC Intelligence finds all of these, explains each item, and makes every cleanup restorable.</p>
        <div className="mt-4"><StoreButton label="Try PC Intelligence free" /></div>
      </div>
    </main>
  )
}
