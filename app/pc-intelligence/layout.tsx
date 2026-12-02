import Link from "next/link"
import "./pci.css"
import { STORE_URL } from "./content"

export default function PciLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pci">
      <header className="sticky top-3 z-50 flex justify-center px-3">
        <nav aria-label="PC Intelligence" className="pill-nav flex items-center gap-1 rounded-2xl py-1.5 pl-4 pr-1.5 text-[15px]">
          <Link href="/pc-intelligence" className="mr-2 flex items-center gap-2 whitespace-nowrap font-medium tracking-tight">
            <span aria-hidden className="inline-block size-3.5 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #ffe3a8, #f2a93b 60%, #d98614)" }} />
            PC Intelligence
          </Link>
          <Link href="/pc-intelligence#tour" className="btn-ghost hidden !py-2 sm:inline-flex">Product</Link>
          <Link href="/pc-intelligence/developers" className="btn-ghost hidden !py-2 lg:inline-flex">Developers</Link>
          <Link href="/pc-intelligence/guides" className="btn-ghost hidden !py-2 sm:inline-flex">Guides</Link>
          <Link href="/pc-intelligence#faq" className="btn-ghost hidden !py-2 md:inline-flex">FAQ</Link>
          <a href={STORE_URL} target="_blank" rel="noopener" className="btn-amber ml-1 !py-2">Try it free</a>
        </nav>
      </header>
      {children}
      <footer className="mx-auto mt-24 max-w-6xl border-t border-[var(--line)] px-6 py-10 text-[14px] text-[var(--muted)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p>
            PC Intelligence by <a href="/" className="underline underline-offset-2 hover:text-[var(--ink)]">Adeel Atta</a> · Windows 11 & 10
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            <Link href="/pc-intelligence/guides" className="hover:text-[var(--ink)]">Guides</Link>
            <Link href="/pc-intelligence/privacy" className="hover:text-[var(--ink)]">Privacy</Link>
            <a href={STORE_URL} target="_blank" rel="noopener" className="hover:text-[var(--ink)]">Microsoft Store</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
