// "Everything about your PC": every section of the app, one honest line each.
// The small visuals are drawn from the app's own vocabulary (no invented figures shown as real).

type Tile = { name: string; text: string; span?: string; visual: React.ReactNode }

const Bar = ({ label, pct, tone = "var(--ink)" }: { label: string; pct: number; tone?: string }) => (
  <div className="text-[12px]">
    <div className="flex justify-between text-[var(--muted)]"><span>{label}</span><span>{pct}%</span></div>
    <div className="mt-1 h-1.5 rounded-full bg-[#ece7df]"><div className="h-full rounded-full" style={{ width: `${pct}%`, background: tone }} /></div>
  </div>
)
const Pill = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <span className={`inline-block rounded-full px-2.5 py-1 text-[12px] ${dark ? "bg-[var(--ink)] text-white" : "bg-[#f1ece4] text-[var(--ink)]"}`}>{children}</span>
)

const TILES: Tile[] = [
  {
    name: "Diagnostics",
    text: "A health score with the evidence behind it: disk health, battery wear, memory pressure, temperatures and relevant Windows events.",
    span: "md:col-span-2",
    visual: (
      <div className="flex items-end gap-6">
        <p className="text-[64px] leading-none tracking-[-0.05em]">89<span className="text-[20px] text-[var(--muted)]">/100</span></p>
        <div className="flex flex-col gap-1.5 pb-2"><Pill>✓ Disk health good</Pill><Pill>! Drive almost full</Pill></div>
      </div>
    ),
  },
  {
    name: "Storage",
    text: "See which folders fill each drive, the largest files, and exact duplicate copies.",
    visual: (
      <div className="grid h-24 grid-cols-6 grid-rows-3 gap-1" aria-hidden>
        <div className="col-span-3 row-span-3 rounded-md bg-[var(--ink)]" />
        <div className="col-span-2 row-span-2 rounded-md bg-[#8d867c]" />
        <div className="row-span-2 rounded-md bg-[#c9c1b5]" />
        <div className="col-span-2 rounded-md bg-[var(--honey)]" />
        <div className="rounded-md bg-[#e3ddd4]" />
      </div>
    ),
  },
  {
    name: "Performance",
    text: "Processor, memory, disk and network over the last hour to 30 days, and what is using your PC right now. Quiet mode closes what you don't need.",
    visual: (
      <svg viewBox="0 0 200 56" className="h-14 w-full" aria-hidden>
        <polyline fill="none" stroke="var(--ink)" strokeWidth="2" points="0,44 20,40 40,42 60,30 80,34 100,18 120,26 140,22 160,36 180,30 200,32" />
        <polyline fill="none" stroke="var(--honey)" strokeWidth="2" points="0,50 20,48 40,49 60,46 80,47 100,44 120,45 140,43 160,46 180,44 200,45" />
      </svg>
    ),
  },
  {
    name: "Hardware",
    text: "Processor, graphics, memory modules, motherboard, disks and battery — including how much battery capacity is left.",
    visual: <div className="space-y-2"><Bar label="Battery capacity left" pct={77} /><Bar label="Memory in use" pct={64} tone="var(--honey)" /></div>,
  },
  {
    name: "Startup",
    text: "Every program that starts when you sign in, what it uses, and which ones are safe to turn off.",
    visual: <div className="flex flex-wrap gap-1.5"><Pill>Teams · On</Pill><Pill>Spotify · On</Pill><Pill dark>Security · protected</Pill></div>,
  },
  {
    name: "Processes & network",
    text: "What is running, who made it and what it uses; network adapters, speed and active connections. Windows' own processes are protected.",
    span: "md:col-span-2",
    visual: <div className="flex flex-wrap gap-1.5"><Pill>Chrome · 12 processes</Pill><Pill>Wi-Fi · 2.7 MB/s</Pill><Pill dark>Windows process · protected</Pill></div>,
  },
  {
    name: "Applications",
    text: "Installed apps with size, install date and when you last opened them — spot the big ones you no longer use.",
    visual: <div className="space-y-1.5 text-[12.5px]"><div className="flex justify-between"><span>Old game</span><span className="text-[var(--muted)]">38 GB · 1 y ago</span></div><div className="flex justify-between"><span>Video editor</span><span className="text-[var(--muted)]">4 GB · 8 mo ago</span></div></div>,
  },
  {
    name: "Alerts",
    text: "Optional background monitoring warns you when a drive is almost full — with a button straight to the fix.",
    visual: <div className="chip !whitespace-normal">C: is almost full · Open Cleanup</div>,
  },
  {
    name: "Plain-words help",
    span: "md:col-span-2",
    text: "Every term explained, a glossary, adjustable text size, and no administrator rights needed for everyday use.",
    visual: <p className="text-[13px] text-[var(--muted)]"><span className="text-[var(--ink)]">Processor (CPU)</span> — the chip that runs programs.</p>,
  },
]

export function EverythingGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {TILES.map((t) => (
        <article key={t.name} data-reveal className={`card flex flex-col justify-between gap-6 p-6 ${t.span ?? ""}`}>
          <div className="min-h-[72px]">{t.visual}</div>
          <div>
            <h3 className="text-[22px] tracking-tight">{t.name}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{t.text}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
