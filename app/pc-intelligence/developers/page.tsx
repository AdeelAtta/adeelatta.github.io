import type { Metadata } from "next"
import Link from "next/link"
import { BASE, GUIDES, PRICE, SITE } from "../content"
import { Breadcrumbs, Faq, JsonLd, StoreButton } from "../ui"
import { PageMotion } from "../motion"

const URL = `${BASE}/developers`

export const metadata: Metadata = {
  title: "Free Disk Space from npm, Cargo, Docker, WSL, Claude Code & Cursor on Windows | PC Intelligence",
  description:
    "Reclaim gigabytes from developer caches and AI coding agents on Windows — npm, pnpm, pip, Gradle, Cargo, Go, Docker, WSL, Claude Code, Codex and Cursor — safely, with everything restorable.",
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-snippet": -1 },
  openGraph: { title: "PC Intelligence for developers", description: "Reclaim gigabytes from dev caches and AI coding agents — restorable.", url: URL, type: "website", siteName: "PC Intelligence by Adeel Atta", images: [`${BASE}/screenshots/3-ai-agents.png`] },
}

const GROUPS: { name: string; what: string; tools: string[] }[] = [
  { name: "AI coding agents", what: "Caches, logs and temporary workspaces; old sessions (90 days) and leftover worktrees only for you to choose.", tools: ["Claude Code", "OpenAI Codex CLI", "Cursor", "Gemini CLI", "Aider"] },
  { name: "JavaScript", what: "Package caches and old node_modules, .next and .turbo folders in projects you have not touched for 30 days.", tools: ["npm", "pnpm", "Yarn", "Playwright"] },
  { name: "Python", what: "Download and wheel caches; Conda's package cache for review. Virtual environments are never included.", tools: ["pip", "Poetry", "uv", "Conda"] },
  { name: "Java, .NET, Rust, Go", what: "Gradle and Maven caches, NuGet packages, Cargo's registry and old target folders, Go's build cache.", tools: ["Gradle", "Maven", "NuGet", "Cargo", "rustup", "Go"] },
  { name: "Editors", what: "Visual Studio Code caches and logs. Extensions and settings stay.", tools: ["VS Code"] },
  { name: "Docker and WSL", what: "Docker's own disk report and explicit, previewed prune operations (you confirm each; volumes are never pruned). WSL virtual-disk sizes per distribution.", tools: ["Docker", "WSL"] },
]

const NEVER = [
  "Source code and anything inside a Git repository's history",
  "Uncommitted work: a worktree is offered only when `git status` is clean, and checked again right before it moves",
  "AI-agent memory, CLAUDE.md and AGENTS.md, settings, MCP configuration and sign-in",
  "SSH and GPG keys, cloud CLI credentials, .env files and certificates",
  "Virtual environments, installed tools (~/.cargo/bin) and JDK toolchains",
]

const FAQS = [
  { q: "Will cleaning developer caches break my projects?", a: "No. Package caches are downloaded again when needed, and build folders are rebuilt. Folders in use are skipped, and everything goes to a restorable quarantine first." },
  { q: "Does PC Intelligence delete my Claude Code or Codex history?", a: "Never automatically. Sessions unused for 90 days are listed for you to choose, moved to the quarantine, and can be restored to resume them. Memory, settings and sign-in are always protected." },
  { q: "Can it shrink WSL or Docker disks?", a: "It shows how much space Docker and each WSL distribution use. Docker prune operations run only after you preview and confirm them (Docker deletes those itself, so they are not restorable). Compacting a WSL virtual disk needs an administrator tool and is explained, not done automatically." },
]

const devGuides = GUIDES.filter((g) => !["Windows", "Chrome, Edge, Brave"].includes(g.tool))

export default function DevelopersPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-10 pt-16 md:pt-20">
      <PageMotion />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebPage", name: "PC Intelligence for developers", url: URL, about: { "@id": `${BASE}#app` }, author: { "@type": "Person", name: "Adeel Atta", url: SITE } },
            { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Adeel Atta", item: SITE },
                { "@type": "ListItem", position: 2, name: "PC Intelligence", item: BASE },
                { "@type": "ListItem", position: 3, name: "For developers", item: URL },
              ],
            },
          ],
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "PC Intelligence", href: "/pc-intelligence" }, { name: "For developers" }]} />

      <section className="pt-10">
        <p className="text-[14px] text-[var(--muted)]">For developers and AI-agent users on Windows</p>
        <h1 data-words className="display mt-4 max-w-5xl text-[44px] md:text-[84px]">Reclaim gigabytes from your dev tools.</h1>
        <p className="lede mt-6 max-w-2xl">
          npm, Cargo, Gradle, Docker, WSL, Claude Code, Codex and Cursor quietly fill your drive. PC Intelligence finds what each tool can safely give back,
          explains it, and keeps everything it cleans in a quarantine you can restore from.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <StoreButton label="Try it free for 30 days" />
          <span className="text-[13px] text-[var(--muted)]">then {PRICE} once · all future updates included</span>
        </div>
      </section>

      <section className="pt-28">
        <h2 data-words className="title text-[40px] md:text-[64px]">What it cleans</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {GROUPS.map((g) => (
            <article key={g.name} data-reveal className="card p-6">
              <h3 className="text-[24px] tracking-tight">{g.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{g.what}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {g.tools.map((t) => <span key={t} className="rounded-full bg-[#f1ece4] px-2.5 py-1 text-[12.5px]">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pt-28">
        <div data-reveal className="panel-dark grid gap-10 p-8 md:grid-cols-2 md:p-14">
          <h2 className="title text-[36px] text-white md:text-[52px]">What it never touches</h2>
          <ul className="space-y-3 text-[16px] leading-relaxed text-[#d9d3c9]">
            {NEVER.map((n) => <li key={n} className="border-b border-white/10 pb-3 last:border-0">{n.replace(/`/g, "")}</li>)}
          </ul>
        </div>
      </section>

      <section className="pt-28">
        <h2 data-words className="title text-[40px] md:text-[64px]">Developer guides</h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {devGuides.map((g) => (
            <li key={g.slug} data-reveal>
              <Link href={`/pc-intelligence/guides/${g.slug}`} className="card block h-full p-5 transition-shadow hover:shadow-[0_14px_40px_rgba(22,22,20,0.08)]">
                <span className="text-[12.5px] text-[var(--muted)]">{g.tool}</span>
                <span className="mt-1 block text-[16px] leading-snug">{g.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-4xl pt-28">
        <h2 data-words className="title text-[40px] md:text-[56px]">Questions</h2>
        <div className="mt-8"><Faq faqs={FAQS} /></div>
      </section>

      <section className="pt-28">
        <div className="rounded-[28px] bg-[var(--stone)] px-6 py-16 text-center">
          <h2 className="display text-[40px] md:text-[68px]">Get your gigabytes back.</h2>
          <div className="mt-8 flex justify-center"><StoreButton label="Get it from the Microsoft Store" /></div>
          <p className="mt-4 text-[13px] text-[var(--muted)]"><Link href="/pc-intelligence" className="underline underline-offset-2">Everything PC Intelligence does</Link></p>
        </div>
      </section>
    </main>
  )
}
