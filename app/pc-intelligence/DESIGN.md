# PC Intelligence pages: design

Direction requested by the owner: follow the **zelt.app** design language: calm warm-stone surfaces, very large light-weight grotesk headlines, a floating pill navigation, amber pill buttons, one glowing hero object, floating UI "notification" chips, and a dark rounded panel. We follow the *language*, not zelt's assets or copy: every visual here is built in CSS from PC Intelligence's own content.

**Page job:** get a Windows user who wants space back (often a developer) to trust the app enough to try it from the Microsoft Store.

## Tokens

| Name | Hex | Use |
|---|---|---|
| Stone | `#E7E3DD` | Hero and nav-bar backdrop |
| Paper | `#F6F3EE` | Page background |
| Card | `#FFFFFF` | Chips, cards, FAQ rows |
| Ink | `#161614` | Text, dark panel |
| Graphite | `#2B2B29` | Dark panel surface |
| Muted | `#6F6A63` | Secondary text |
| Line | `#DDD7CE` | Hairlines and borders |
| Amber | `#FFCF6E` | Primary buttons (text in Ink) |
| Honey | `#F2A93B` | The orb's core and its glow |

Inside `.pci`, the site's own variables (`--bg-primary`, `--text-primary`, `--border`, `--accent` …) are redefined to these values. The pages, and the privacy page, therefore stay light and readable even when the rest of the site is in dark mode.

## Type

- **Display:** Onest (the site's sans), weight 400, letter-spacing −0.045em. Sizes run 56 → 104 px for the hero and 44 → 72 px for section titles. The weight stays light: zelt's look is large *and* thin, never bold.
- **Body:** Onest 400, 17–18 px, line-height 1.55, in Ink or Muted.
- **Utility:** the system monospace, for folder paths and commands only.

## Layout

```
 ┌──────────── pill nav (floats, centred) ────────────┐
 │        Free up space.                               │  hero on Stone
 │        Undo anytime.            (huge, centred)     │
 │   sub · [Amber: Try free]  Free 30 days · $4.99 once │
 │            ( glowing Honey orb )                    │
 │   [chip] 84 MB moved to quarantine   [chip] ↺ …     │  chips float around the orb
 └─────────────────────────────────────────────────────┘
  Product tour: tab list │ screenshot │ big title + text   (Paper)
  Why PC Intelligence?   alternating rows: text ⟷ chip visual
  ███ dark Graphite panel: developer & AI-agent caches ███
  Private · Safe · Fair  (three quiet columns)
  Guides grid · FAQ rows · big Amber CTA · small footer
```

## Signature

**The quarantine orb.** A warm Honey sphere, the "safe jar" everything cleaned goes into. Real PC Intelligence events float around it as white chips: "84 MB moved to quarantine", "↺ Restored 12 items", "Documents · always protected". It is the product's promise, *cleanup you can undo*, shown as one object. It drifts slowly, and stays still for people who prefer reduced motion.

## Rules

- **One accent:** Amber is for actions only. Honey appears only in the orb.
- **Rounded corners:** 999 px pills, 20 px cards, 28 px dark panel.
- **No numbered markers:** the sections are not a sequence. "How cleanup works" is the one exception, because it is a real process.
- **Quality floor:** visible focus rings, works on mobile, `prefers-reduced-motion` respected.
