import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy – PC Intelligence: Safe Cleanup & PC Health",
  description:
    "PC Intelligence works entirely on your PC: no account, no telemetry, no internet connection. What it stores, where, and how to delete it.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://adeelatta.dev/pc-intelligence/privacy" },
  openGraph: {
    title: "Privacy Policy – PC Intelligence",
    description: "PC Intelligence sends nothing over the internet. Everything it records stays on your PC, and you can delete it.",
    url: "https://adeelatta.dev/pc-intelligence/privacy",
    siteName: "PC Intelligence by Adeel Atta",
    locale: "en_US",
    type: "website",
  },
}

const h2 = "mb-3 text-[22px] font-medium leading-[1.35] text-[var(--clr-ink)]"
const code = "rounded bg-[var(--clr-hairline)] px-1.5 py-0.5 text-sm"

export default function PcIntelligencePrivacyPage() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}>
      <style>{`
        .pcp {
          --clr-ink: var(--text-primary);
          --clr-slate: var(--text-primary);
          --clr-steel: var(--text-secondary);
          --clr-hairline: var(--border);
          --clr-green-dark: var(--accent);
          font-family: Inter, system-ui, -apple-system, sans-serif;
          font-size: 16px;
          line-height: 1.55;
        }
        .pcp * { font-family: inherit; }
        .pcp h1, .pcp h2 { letter-spacing: normal; }
        .pcp code { background: var(--bg-hover); color: var(--text-primary); }
        .pcp .pcp-summary { background: var(--bg-card); }
      `}</style>
      <div className="pcp mx-auto max-w-3xl px-8 py-20 md:py-28">
        <h1 className="text-[36px] font-medium leading-[1.25] tracking-[-0.5px] text-[var(--clr-ink)]">Privacy Policy</h1>
        <p className="mt-2 text-sm text-[var(--clr-steel)]">
          PC Intelligence: Safe Cleanup &amp; PC Health · Last updated: November 30, 2026
        </p>

        <div className="mt-10 space-y-8 text-base leading-[1.55] text-[var(--clr-slate)]">
          <section className="pcp-summary rounded-lg border p-5" style={{ borderColor: "var(--clr-hairline)" }}>
            <strong className="text-[var(--clr-ink)]">In short:</strong> PC Intelligence works entirely on your PC. It has no
            account, sends nothing over the internet, and contains no telemetry, analytics or advertising. Everything it records
            stays on your computer, and you can delete it.
          </section>

          <section>
            <h2 className={h2}>Network access</h2>
            <p>
              The app makes no network connections: no telemetry, analytics, crash reporting, update checks or online lookups.
              Its interface blocks every remote connection. Updates come through the Microsoft Store.
            </p>
          </section>

          <section>
            <h2 className={h2}>What is stored on your PC</h2>
            <p>
              In <code className={code}>%LOCALAPPDATA%\com.pcintelligence.desktop</code>, readable only by your Windows account:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-6">
              <li>Your settings.</li>
              <li>Performance measurements: detailed for 24 hours, minute summaries for 30 days.</li>
              <li>Hardware information (no serial numbers or device IDs).</li>
              <li>
                Storage scan results: folder and file <strong>names, paths and sizes</strong>, never their contents. The last 20
                scans are kept.
              </li>
              <li>Cleanup history and the quarantine: the items you chose to clean, kept so you can restore them, until you delete them.</li>
              <li>Locations and sizes of AI coding agents and developer tools.</li>
              <li>Startup programs and installed applications (names, publishers, paths).</li>
              <li>Health check results, suggestions and notifications.</li>
              <li>Logs, kept for 7 days.</li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>What is read but not stored</h2>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>File contents, only when you start a duplicate search, to compare files. The results stay on your PC.</li>
              <li>Windows&apos; record of when programs were last opened, shown on the Applications page.</li>
              <li>The name of your Wi-Fi network, for display.</li>
              <li>For leftover Git worktrees, Git is asked whether there is unsaved work.</li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>Never collected</h2>
            <p>
              Passwords, browser history, cookies, the contents of your documents, the contents of AI conversations, keystrokes
              and network traffic.
            </p>
          </section>

          <section>
            <h2 className={h2}>Purchases</h2>
            <p>
              PC Intelligence is sold through the Microsoft Store. Microsoft handles the purchase and the free trial; the app only
              asks Windows whether it has been bought, and receives no payment or personal details.
            </p>
          </section>

          <section>
            <h2 className={h2}>Sharing</h2>
            <p>Nothing is shared with the developer or anyone else, because nothing leaves your PC.</p>
          </section>

          <section>
            <h2 className={h2}>Deleting your data</h2>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>Storage scans can be deleted from the app&apos;s history.</li>
              <li>Quarantined items can be restored or permanently deleted from the Cleanup page.</li>
              <li>
                Uninstalling the app removes it; its data folder above can then be deleted. You are warned first if the quarantine
                still holds items.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>Children&apos;s privacy</h2>
            <p>The app collects no personal information from anyone, including children.</p>
          </section>

          <section>
            <h2 className={h2}>Changes to this policy</h2>
            <p>If this policy changes, the date above is updated.</p>
          </section>

          <section className="border-t pt-8" style={{ borderColor: "var(--clr-hairline)" }}>
            <h2 className={h2}>Contact</h2>
            <p>
              <strong className="text-[var(--clr-ink)]">Adeel Atta</strong> ·{" "}
              <a
                href="https://adeelatta.dev"
                className="font-medium underline underline-offset-2"
                style={{ color: "var(--clr-green-dark)" }}
              >
                adeelatta.dev
              </a>
            </p>
          </section>
        </div>

        <p className="mt-12 pt-6 text-center text-sm text-[var(--clr-steel)]" style={{ borderTop: "1px solid var(--clr-hairline)" }}>
          © 2026 Adeel Atta · PC Intelligence is open source (MIT License).
        </p>
      </div>
    </div>
  )
}
