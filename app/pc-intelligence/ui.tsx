import Link from "next/link"
import { STORE_URL } from "./content"

/** Structured data for search engines and AI answer engines. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function StoreButton({ label = "Get it from the Microsoft Store" }: { label?: string }) {
  return (
    <a
      href={STORE_URL}
      target="_blank"
      rel="noopener"
      className="inline-flex items-center gap-2 rounded-full bg-text-primary px-5 py-2.5 font-sans text-[14px] font-semibold text-bg-primary transition-opacity hover:opacity-85"
    >
      <svg aria-hidden viewBox="0 0 23 23" className="size-4"><path fill="#f25022" d="M1 1h10v10H1z" /><path fill="#7fba00" d="M12 1h10v10H12z" /><path fill="#00a4ef" d="M1 12h10v10H1z" /><path fill="#ffb900" d="M12 12h10v10H12z" /></svg>
      {label}
    </a>
  )
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-sans text-[13px] text-text-secondary">
      {items.map((it, i) => (
        <span key={it.name}>
          {i > 0 && <span className="mx-1.5 text-text-muted">/</span>}
          {it.href ? <Link href={it.href} className="hover:text-text-primary hover:underline">{it.name}</Link> : <span aria-current="page">{it.name}</span>}
        </span>
      ))}
    </nav>
  )
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-bg-card">
      {faqs.map((f) => (
        <details key={f.q} className="group px-5 py-4">
          <summary className="cursor-pointer list-none font-sans text-[16px] font-medium text-text-primary">
            <h3 className="inline">{f.q}</h3>
          </summary>
          <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export const Code = ({ children }: { children: string }) => (
  <code className="rounded bg-bg-card px-1.5 py-0.5 font-mono text-[0.9em] text-text-primary">{children}</code>
)

/** Renders `backtick` spans in plain text as code. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`)/).map((p, i) => (p.startsWith("`") ? <Code key={i}>{p.slice(1, -1)}</Code> : <span key={i}>{p}</span>))}</>
}
