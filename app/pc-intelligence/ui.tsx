import Link from "next/link"
import { STORE_URL } from "./content"

/** Structured data for search engines and AI answer engines. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function StoreButton({ label = "Get it from the Microsoft Store" }: { label?: string }) {
  return (
    <a href={STORE_URL} target="_blank" rel="noopener" className="btn-amber">
      <svg aria-hidden viewBox="0 0 23 23" className="size-4"><path fill="#f25022" d="M1 1h10v10H1z" /><path fill="#7fba00" d="M12 1h10v10H12z" /><path fill="#00a4ef" d="M1 12h10v10H1z" /><path fill="#ffb900" d="M12 12h10v10H12z" /></svg>
      {label}
    </a>
  )
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-text-secondary">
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
    <div className="space-y-2">
      {faqs.map((f) => (
        <details key={f.q} className="card group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
            <h3 className="text-[17px] font-normal tracking-tight text-text-primary">{f.q}</h3>
            <span aria-hidden className="faq-plus text-[22px] leading-none text-text-secondary">+</span>
          </summary>
          <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-text-secondary">{f.a}</p>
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
