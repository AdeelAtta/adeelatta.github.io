import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BASE, GUIDES, PRICE, SITE, UPDATED, guideBySlug } from "../../content"
import { Breadcrumbs, Code, Faq, JsonLd, Rich, StoreButton } from "../../ui"

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug)
  if (!g) return {}
  const url = `${BASE}/guides/${g.slug}`
  return {
    title: `${g.title} | PC Intelligence`,
    description: g.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-snippet": -1 },
    authors: [{ name: "Adeel Atta", url: SITE }],
    openGraph: { title: g.title, description: g.description, url, type: "article", siteName: "PC Intelligence by Adeel Atta" },
    twitter: { card: "summary", title: g.title, description: g.description },
  }
}

const plain = (s: string) => s.replace(/`/g, "")

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug)
  if (!g) notFound()
  const url = `${BASE}/guides/${g.slug}`
  const related = g.related.map(guideBySlug).filter((x) => x !== undefined)
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "HowTo",
              "@id": `${url}#howto`,
              name: g.title,
              description: plain(g.answer),
              url,
              dateModified: UPDATED,
              author: { "@type": "Person", name: "Adeel Atta", url: SITE },
              tool: [{ "@type": "HowToTool", name: g.tool }],
              step: g.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: plain(s) })),
            },
            { "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Adeel Atta", item: SITE },
                { "@type": "ListItem", position: 2, name: "PC Intelligence", item: BASE },
                { "@type": "ListItem", position: 3, name: "Guides", item: `${BASE}/guides` },
                { "@type": "ListItem", position: 4, name: g.title, item: url },
              ],
            },
          ],
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "PC Intelligence", href: "/pc-intelligence" }, { name: "Guides", href: "/pc-intelligence/guides" }, { name: g.tool }]} />

      <article className="mt-8">
        <h1 className="font-sans text-[32px] font-semibold leading-tight text-text-primary md:text-[40px]">{g.title}</h1>
        <p className="mt-2 font-sans text-[13px] text-text-muted">By Adeel Atta · Updated {UPDATED} · Windows 11 and 10</p>

        <section aria-label="Short answer" className="mt-6 rounded-xl border border-border bg-bg-card p-5">
          <h2 className="font-sans text-[14px] font-semibold uppercase tracking-wider text-accent">Short answer</h2>
          <p className="mt-2 text-[17px] leading-relaxed text-text-primary"><Rich text={g.answer} /></p>
        </section>

        <section className="mt-10">
          <h2 className="font-sans text-[24px] font-semibold text-text-primary">Where are the files?</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-[16px] text-text-secondary">
            {g.where.map((w) => <li key={w}><Code>{w}</Code></li>)}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-sans text-[24px] font-semibold text-text-primary">Is it safe to delete?</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-text-secondary">
            <strong className="text-text-primary">{g.safe}.</strong> <Rich text={g.why} />
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-sans text-[24px] font-semibold text-text-primary">How to do it</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6 text-[16px] leading-relaxed text-text-secondary">
            {g.steps.map((s) => <li key={s}><Rich text={s} /></li>)}
          </ol>
          {g.commands && (
            <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-bg-card p-4 font-mono text-[14px] text-text-primary">{g.commands.join("\n")}</pre>
          )}
        </section>

        <section className="mt-10 rounded-xl border border-border p-5">
          <h2 className="font-sans text-[20px] font-semibold text-text-primary">With PC Intelligence</h2>
          <p className="mt-2 text-[16px] leading-relaxed text-text-secondary">{g.inApp} Every cleanup is restorable from the quarantine.</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <StoreButton label="Try PC Intelligence free" />
            <span className="font-sans text-[13px] text-text-muted">30 days free, then {PRICE} once · all future updates included</span>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-sans text-[24px] font-semibold text-text-primary">Questions</h2>
          <div className="mt-4"><Faq faqs={g.faqs} /></div>
        </section>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-sans text-[20px] font-semibold text-text-primary">Related guides</h2>
            <ul className="mt-3 space-y-1">
              {related.map((r) => (
                <li key={r.slug}><Link href={`/pc-intelligence/guides/${r.slug}`} className="text-[15px] text-text-primary underline underline-offset-2">{r.title}</Link></li>
              ))}
              <li><Link href="/pc-intelligence/guides" className="text-[15px] text-text-secondary underline underline-offset-2">All guides</Link></li>
            </ul>
          </section>
        )}
      </article>
    </main>
  )
}
