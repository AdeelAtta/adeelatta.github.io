// PC Intelligence: product facts, FAQ and the guide pages.
// Folder paths and "is it safe" verdicts come from the app's own cleanup rules
// (exported from the PC Intelligence source), so the guides never contradict the app.

export const SITE = "https://adeelatta.dev"
export const BASE = `${SITE}/pc-intelligence`
export const STORE_URL = "https://apps.microsoft.com/detail/9PFRWF0T0T0D"
export const STORE_ID = "9PFRWF0T0T0D"
export const PRODUCT = "PC Intelligence: Safe Cleanup & PC Health"
export const PRICE = "$4.99"
export const UPDATED = "2026-12-02"

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is PC Intelligence?",
    a: "PC Intelligence is a Windows 10 and Windows 11 app that explains how your PC is doing in plain words, shows what fills your disk or slows it down, and cleans safely: everything it cleans goes to a quarantine first, so you can restore it with one click.",
  },
  {
    q: "Is PC Intelligence safe to use?",
    a: "Yes. Nothing is deleted without you asking. Cleaned items are moved to a quarantine on the same drive and can be restored to their original place. Documents, photos, passwords, browser history, source code, credentials and AI-agent memory are always protected, and every item is re-checked right before it is moved.",
  },
  {
    q: "How much does PC Intelligence cost?",
    a: "It is free for 30 days. After that it is a one-time purchase of $4.99 in the Microsoft Store: no subscription, and all future updates and features are included. After the trial, everything that shows your PC's state keeps working; cleaning needs the full version, and you can always restore what you cleaned.",
  },
  {
    q: "Does PC Intelligence collect my data?",
    a: "No. It has no account, no telemetry, no analytics and makes no internet connections. Everything it records stays on your PC.",
  },
  {
    q: "Why does cleaned space not appear free straight away?",
    a: "Because cleaned items are kept in the quarantine so you can undo the cleanup. The space is freed when you delete them permanently in the Quarantine tab. Nothing is ever deleted automatically.",
  },
  {
    q: "Can PC Intelligence clean caches from developer tools and AI coding agents?",
    a: "Yes. It knows the caches of npm, pnpm, Yarn, pip, uv, Conda, Gradle, Maven, NuGet, Cargo, Go, Playwright and VS Code, and of AI coding agents such as Claude Code, OpenAI Codex CLI, Cursor, Gemini CLI and Aider. Memory, instructions, settings and sign-in are never cleaned; old agent sessions and leftover worktrees are offered only for you to choose.",
  },
  {
    q: "How is PC Intelligence different from Windows Disk Cleanup or Storage Sense?",
    a: "Windows' tools delete permanently and focus on Windows' own files. PC Intelligence explains every item, lets you undo any cleanup from its quarantine, and also covers browsers, developer tools and AI coding agents. It works well alongside Storage Sense.",
  },
  {
    q: "Which Windows versions are supported?",
    a: "Windows 10 (version 1903 or later) and Windows 11, on 64-bit (x64) PCs.",
  },
]

export const FEATURES: { title: string; text: string }[] = [
  { title: "Cleanup you can undo", text: "Everything you clean goes to a quarantine first. Restore any item to its original place with one click." },
  { title: "PC health in plain words", text: "A clear verdict — what needs attention and what to do next — instead of raw numbers." },
  { title: "Storage analysis", text: "See which folders fill your drive, and find duplicate files with an exact content check." },
  { title: "Performance and Quiet mode", text: "Processor, memory and disk use over time, what is running right now, and one-click Quiet mode." },
  { title: "Developer and AI-agent cleanup", text: "npm, pnpm, Cargo, Gradle, Docker, WSL, Claude Code, Codex and Cursor — caches, old sessions and leftover worktrees." },
  { title: "Diagnostics and health score", text: "Disk health, battery wear, memory pressure, temperatures and Windows events, with the evidence behind every finding." },
  { title: "Hardware inventory", text: "Processor, graphics, memory, motherboard, disks and battery capacity." },
  { title: "Startup and applications", text: "What starts with Windows, and which installed apps are large or unused." },
  { title: "Alerts", text: "Optional background monitoring warns when a drive is almost full." },
  { title: "Private by design", text: "No account, no internet connection, no telemetry. Everything stays on your PC." },
]

export type Guide = {
  slug: string
  /** <title> and H1 — the search question, answered on the page. */
  title: string
  /** Meta description (≤ 155 characters). */
  description: string
  tool: string
  /** Answer-first summary: the direct answer in 2–3 sentences. */
  answer: string
  where: string[]
  safe: "Safe to delete" | "Review before deleting"
  why: string
  steps: string[]
  commands?: string[]
  inApp: string
  faqs: { q: string; a: string }[]
  related: string[]
}

export const GUIDES: Guide[] = [
  {
    slug: "clear-npm-cache-windows",
    title: "How to clear the npm cache on Windows (safely)",
    description: "Where the npm cache lives on Windows, whether it is safe to delete, and how to clear it with npm cache clean or with one click.",
    tool: "npm",
    answer: "Run `npm cache clean --force` in a terminal. The npm cache (%LOCALAPPDATA%\\npm-cache) only holds downloaded packages, the npx cache and logs, so clearing it is safe: your projects' node_modules are not affected, and npm downloads packages again when needed.",
    where: ["%LOCALAPPDATA%\\npm-cache"],
    safe: "Safe to delete",
    why: "It is a download cache; your projects' node_modules are not affected.",
    steps: ["Close running npm or npx commands.", "Open a terminal (PowerShell or Command Prompt).", "Run the command below.", "Optionally run `npm cache verify` to check the cache."],
    commands: ["npm cache clean --force"],
    inApp: "PC Intelligence lists the npm cache under Developer tools, shows its size and moves it to the quarantine, so you can restore it if a build suddenly needs it offline.",
    faqs: [
      { q: "Will clearing the npm cache break my projects?", a: "No. node_modules folders in your projects are separate. npm only downloads packages again the next time it needs them." },
      { q: "Why is my npm cache so big?", a: "npm keeps every package version it ever downloaded, plus npx packages and logs. It is never trimmed automatically, so it grows over time." },
    ],
    related: ["clean-pnpm-store-windows", "clear-yarn-cache-windows", "delete-node-modules-folders"],
  },
  {
    slug: "clean-pnpm-store-windows",
    title: "How to clean the pnpm store on Windows",
    description: "Free disk space used by pnpm: why pnpm store prune is better than deleting the store, and where the store lives on Windows.",
    tool: "pnpm",
    answer: "Run `pnpm store prune`. It removes packages no project uses any more. Deleting the whole store (%LOCALAPPDATA%\\pnpm\\store) is possible — projects keep working because their files are hard links — but frees less space than its size suggests.",
    where: ["%LOCALAPPDATA%\\pnpm\\store", "%LOCALAPPDATA%\\pnpm-cache (metadata cache)"],
    safe: "Review before deleting",
    why: "Re-downloadable, but removing it frees less space than its size suggests, because projects share its files through hard links.",
    steps: ["Open a terminal in any folder.", "Run the command below.", "To see where the store is, run `pnpm store path`."],
    commands: ["pnpm store prune"],
    inApp: "PC Intelligence offers the pnpm metadata cache as safe, and the content store only for review, explaining why prune is usually the better choice.",
    faqs: [
      { q: "Is it safe to delete the pnpm store?", a: "Your projects keep working because their node_modules files are hard links, but only space for packages no project still uses is freed. `pnpm store prune` does exactly that, so prefer it." },
    ],
    related: ["clear-npm-cache-windows", "clear-yarn-cache-windows", "delete-node-modules-folders"],
  },
  {
    slug: "clear-yarn-cache-windows",
    title: "How to clear the Yarn cache on Windows",
    description: "Clear the Yarn classic or Berry global cache on Windows with yarn cache clean, and why it is safe.",
    tool: "Yarn",
    answer: "Run `yarn cache clean`. The Yarn global cache only holds downloaded packages, so clearing it is safe; Yarn downloads them again when a project installs.",
    where: ["%LOCALAPPDATA%\\Yarn\\Cache (Yarn classic)", "%LOCALAPPDATA%\\Yarn\\Berry\\cache (Yarn Berry global cache)"],
    safe: "Safe to delete",
    why: "A download cache.",
    steps: ["Open a terminal.", "Run the command below.", "Run `yarn cache dir` to see the cache location."],
    commands: ["yarn cache clean"],
    inApp: "PC Intelligence cleans both Yarn classic and Berry global caches in one step, restorable from the quarantine.",
    faqs: [{ q: "Does yarn cache clean affect my project?", a: "No. Your project's dependencies stay installed; only the shared download cache is cleared." }],
    related: ["clear-npm-cache-windows", "clean-pnpm-store-windows"],
  },
  {
    slug: "clear-pip-cache-windows",
    title: "How to clear the pip cache on Windows",
    description: "Free space used by pip's HTTP and wheel cache on Windows with pip cache purge. Installed packages and virtual environments are not affected.",
    tool: "pip",
    answer: "Run `pip cache purge` (pip 20.1 or newer). pip's cache only holds downloaded files and built wheels, so clearing it is safe: installed packages and virtual environments are not affected.",
    where: ["%LOCALAPPDATA%\\pip\\Cache"],
    safe: "Safe to delete",
    why: "A download cache; installed packages and virtual environments are not affected.",
    steps: ["Open a terminal.", "Run the command below.", "Run `pip cache info` to see the size first."],
    commands: ["pip cache purge"],
    inApp: "PC Intelligence shows the pip cache size and cleans it restorably, together with Poetry, uv and Conda caches.",
    faqs: [{ q: "Will clearing the pip cache uninstall packages?", a: "No. It only removes downloaded files and built wheels; installed packages stay where they are." }],
    related: ["clear-uv-cache-windows", "clean-conda-packages-windows"],
  },
  {
    slug: "clear-uv-cache-windows",
    title: "How to clear the uv cache on Windows",
    description: "Free space used by uv's package cache with uv cache clean or uv cache prune, and why less space may be freed than expected.",
    tool: "uv",
    answer: "Run `uv cache prune` to remove unused entries, or `uv cache clean` to clear everything. The cache is safe to clear; environments created by uv may share files with it, so less space may be freed than the cache size suggests.",
    where: ["%LOCALAPPDATA%\\uv\\cache"],
    safe: "Safe to delete",
    why: "A download and build cache.",
    steps: ["Open a terminal.", "Run one of the commands below.", "Run `uv cache dir` to see the location."],
    commands: ["uv cache prune", "uv cache clean"],
    inApp: "PC Intelligence lists the uv cache under Developer tools and moves it to the quarantine when you clean.",
    faqs: [{ q: "Why didn't clearing the uv cache free all the space?", a: "uv links files from its cache into environments where it can, so files still used by an environment keep using space." }],
    related: ["clear-pip-cache-windows", "clean-conda-packages-windows"],
  },
  {
    slug: "clean-conda-packages-windows",
    title: "How to clean Conda's package cache on Windows",
    description: "Free disk space used by downloaded Conda packages with conda clean --all. Environments are never touched.",
    tool: "Conda",
    answer: "Run `conda clean --all`. It removes downloaded package archives and unused packages from Conda's pkgs folder. Environments are not removed; because they may hard-link files from pkgs, conda clean is safer than deleting the folder by hand.",
    where: ["<Conda install>\\pkgs", "%USERPROFILE%\\.conda\\pkgs"],
    safe: "Review before deleting",
    why: "Re-downloadable, but environments may rely on it for offline use.",
    steps: ["Open Anaconda Prompt or a terminal where conda works.", "Run the command below and confirm."],
    commands: ["conda clean --all"],
    inApp: "PC Intelligence offers Conda's package cache only for review and never includes environments.",
    faqs: [{ q: "Will conda clean delete my environments?", a: "No. It only removes cached package files and tarballs; environments are separate." }],
    related: ["clear-pip-cache-windows", "clear-uv-cache-windows"],
  },
  {
    slug: "clear-gradle-cache-windows",
    title: "How to clear the Gradle cache on Windows",
    description: "Where Gradle's caches are on Windows, how to delete them safely after stopping the daemons, and what is never removed.",
    tool: "Gradle",
    answer: "Stop the Gradle daemons with `gradle --stop` (or `./gradlew --stop`), then delete the contents of %USERPROFILE%\\.gradle\\caches. Gradle downloads and rebuilds what it needs on the next build. JDK toolchains and gradle.properties are not part of the caches.",
    where: ["%USERPROFILE%\\.gradle\\caches", "%USERPROFILE%\\.gradle\\wrapper\\dists", "%USERPROFILE%\\.gradle\\daemon (logs)"],
    safe: "Safe to delete",
    why: "Downloaded or rebuilt by Gradle. Stop running Gradle daemons first; files in use are skipped.",
    steps: ["Run `gradle --stop` in a project, or close Android Studio / IntelliJ.", "Open %USERPROFILE%\\.gradle\\caches in File Explorer.", "Delete its contents.", "Run your next build with a network connection."],
    commands: ["gradle --stop"],
    inApp: "PC Intelligence cleans Gradle's caches, wrapper downloads and daemon logs, skips files in use, and keeps JDK toolchains and settings.",
    faqs: [{ q: "Is it safe to delete the .gradle folder?", a: "Delete the caches, wrapper\\dists and daemon folders rather than the whole .gradle folder: it also holds settings such as gradle.properties." }],
    related: ["clear-nuget-cache-windows", "clear-cargo-cache-windows"],
  },
  {
    slug: "clear-nuget-cache-windows",
    title: "How to clear the NuGet cache on Windows",
    description: "Clear NuGet's global packages folder and HTTP cache with dotnet nuget locals all --clear. Packages restore on the next build.",
    tool: "NuGet",
    answer: "Run `dotnet nuget locals all --clear`. It clears the global packages folder (%USERPROFILE%\\.nuget\\packages), the HTTP cache and plugin caches. Packages are restored again on the next build, so a network connection is needed.",
    where: ["%USERPROFILE%\\.nuget\\packages", "%LOCALAPPDATA%\\NuGet\\v3-cache"],
    safe: "Safe to delete",
    why: "A download cache (needs network to restore).",
    steps: ["Close Visual Studio and running builds.", "Run the command below.", "Rebuild your solution online to restore packages."],
    commands: ["dotnet nuget locals all --clear"],
    inApp: "PC Intelligence cleans NuGet's global packages and HTTP caches restorably.",
    faqs: [{ q: "Will clearing NuGet's cache break my solution?", a: "No. The next restore downloads the packages again. Only offline builds are affected until then." }],
    related: ["clear-gradle-cache-windows", "clear-npm-cache-windows"],
  },
  {
    slug: "clear-cargo-cache-windows",
    title: "How to clear the Cargo cache on Windows",
    description: "Free space used by Cargo's registry and git caches on Windows. Installed binaries in .cargo\\bin are never removed.",
    tool: "Cargo (Rust)",
    answer: "Cargo has no built-in command for this. Delete the contents of %USERPROFILE%\\.cargo\\registry and %USERPROFILE%\\.cargo\\git; Cargo downloads crates again when a project builds. Do not delete %USERPROFILE%\\.cargo\\bin, which holds installed tools. Project target folders are separate and often much larger.",
    where: ["%USERPROFILE%\\.cargo\\registry", "%USERPROFILE%\\.cargo\\git", "%USERPROFILE%\\.rustup\\downloads"],
    safe: "Safe to delete",
    why: "Downloaded again by Cargo when needed.",
    steps: ["Close running cargo builds and rust-analyzer (close your editor).", "Delete the contents of the registry and git folders.", "For project build output, run `cargo clean` inside each project you are not working on."],
    commands: ["cargo clean"],
    inApp: "PC Intelligence cleans Cargo's registry and git caches and rustup downloads, and finds old project target folders from a Storage scan.",
    faqs: [
      { q: "Is it safe to delete .cargo\\registry?", a: "Yes. It only holds downloaded crate archives and their unpacked sources; Cargo downloads them again when needed." },
      { q: "Why is my Rust target folder so large?", a: "Every build profile and dependency version is compiled into target. `cargo clean` in a project removes it; it is rebuilt on the next build." },
    ],
    related: ["delete-node-modules-folders", "clear-go-build-cache-windows"],
  },
  {
    slug: "clear-go-build-cache-windows",
    title: "How to clear the Go build and module cache on Windows",
    description: "Free space used by Go: go clean -cache for the build cache and go clean -modcache for downloaded modules.",
    tool: "Go",
    answer: "Run `go clean -cache` to clear the build cache (%LOCALAPPDATA%\\go-build); it is rebuilt automatically. Run `go clean -modcache` to remove downloaded modules (%USERPROFILE%\\go\\pkg\\mod) — safe, but offline builds then need to download them again.",
    where: ["%LOCALAPPDATA%\\go-build", "%USERPROFILE%\\go\\pkg\\mod"],
    safe: "Safe to delete",
    why: "The build cache is rebuilt automatically; the module cache is re-downloadable (review it if you build offline).",
    steps: ["Open a terminal.", "Run the commands below."],
    commands: ["go clean -cache", "go clean -modcache"],
    inApp: "PC Intelligence offers the Go build cache as safe and the module cache for review.",
    faqs: [{ q: "Does go clean -cache delete my code?", a: "No. It only removes compiled build results; your source code and modules are untouched." }],
    related: ["clear-cargo-cache-windows", "clear-npm-cache-windows"],
  },
  {
    slug: "delete-node-modules-folders",
    title: "How to find and delete old node_modules folders on Windows",
    description: "Free gigabytes by removing node_modules, Rust target and .next folders from projects you are not working on — safely and restorably.",
    tool: "Project build output",
    answer: "Delete node_modules (and target, .next, __pycache__) only in projects you are not working on; they are re-created by `npm install` or the next build. PC Intelligence finds them with a Storage scan, recognises each by evidence (a package.json next to node_modules, Cargo's CACHEDIR.TAG), and only offers folders unchanged for 30 days.",
    where: ["<project>\\node_modules", "<project>\\target", "<project>\\.next", "<project>\\__pycache__"],
    safe: "Review before deleting",
    why: "Re-created by building or installing the project again; select only projects you are not working on.",
    steps: ["List your old projects.", "In each one you are not working on, delete node_modules / target / .next.", "Run `npm install` or build again when you return to the project."],
    commands: ["npx npkill"],
    inApp: "PC Intelligence never offers source files, Git data or virtual environments, and moves build folders to the quarantine so you can restore them.",
    faqs: [{ q: "Can I delete node_modules safely?", a: "Yes, in projects you are not working on. `npm install` (or pnpm/yarn) re-creates it from package.json and the lock file." }],
    related: ["clear-npm-cache-windows", "clear-cargo-cache-windows"],
  },
  {
    slug: "claude-code-disk-space",
    title: "Claude Code using too much disk space? How to clean ~/.claude safely",
    description: "What is inside the .claude folder on Windows, which parts are safe to delete, and how to keep Claude Code's history small.",
    tool: "Claude Code",
    answer: "Delete only Claude Code's caches (~/.claude/cache, shell-snapshots, statsig, telemetry, downloads) — they are re-created. Never delete memory, CLAUDE.md, settings or credentials. Old conversations live in ~/.claude/projects; Claude Code removes transcripts older than its cleanupPeriodDays setting (30 days by default) itself.",
    where: ["%USERPROFILE%\\.claude\\cache, shell-snapshots, statsig, telemetry, downloads (caches)", "%USERPROFILE%\\.claude\\projects (conversation history)"],
    safe: "Review before deleting",
    why: "Caches are re-created by Claude Code; conversation history is your own data and cannot be resumed once deleted.",
    steps: [
      "Close Claude Code.",
      "Delete the contents of the cache folders listed above.",
      "To keep history short, set cleanupPeriodDays in %USERPROFILE%\\.claude\\settings.json (for example 30).",
    ],
    inApp: "PC Intelligence cleans Claude Code's caches automatically on request, offers conversations unused for 90 days only for you to choose (restorable), and never touches memory, settings or credentials.",
    faqs: [
      { q: "Is it safe to delete the .claude folder?", a: "No — it contains your settings, memory, credentials and history. Delete only the cache folders, or let PC Intelligence choose them." },
      { q: "Where does Claude Code store conversations on Windows?", a: "In %USERPROFILE%\\.claude\\projects, one folder per project, one .jsonl file per session." },
    ],
    related: ["codex-sessions-disk-space", "cursor-worktrees-cleanup"],
  },
  {
    slug: "codex-sessions-disk-space",
    title: "OpenAI Codex CLI sessions taking gigabytes? Where they are and how to clean up",
    description: "Codex CLI saves every session under ~/.codex/sessions. How big it gets, what is safe to remove, and what to keep.",
    tool: "OpenAI Codex CLI",
    answer: "Codex CLI saves each session as rollout-*.jsonl files under ~/.codex/sessions (by date) and ~/.codex/archived_sessions; they can grow to many gigabytes. Old sessions you will not resume can be removed. Keep history.jsonl, config.toml, AGENTS.md and auth.json.",
    where: ["%USERPROFILE%\\.codex\\sessions\\YYYY\\MM\\DD", "%USERPROFILE%\\.codex\\archived_sessions"],
    safe: "Review before deleting",
    why: "It is your own session history: once removed, `codex resume` cannot open those sessions.",
    steps: ["Close Codex.", "Open %USERPROFILE%\\.codex\\sessions.", "Remove date folders you no longer need; leave the files listed above."],
    inApp: "PC Intelligence offers Codex sessions unused for 90 days for review only, moves them to the quarantine (restore them to resume), and never includes configuration or sign-in.",
    faqs: [{ q: "Does archiving a Codex session free space?", a: "No. Archived sessions move to ~/.codex/archived_sessions and still use space." }],
    related: ["claude-code-disk-space", "cursor-worktrees-cleanup"],
  },
  {
    slug: "cursor-worktrees-cleanup",
    title: "How to remove leftover Cursor and Codex agent worktrees safely",
    description: "Cursor's agents create repository copies in ~/.cursor/worktrees. How to remove them without losing uncommitted work.",
    tool: "Cursor",
    answer: "List worktrees with `git worktree list` in your main repository, check each has no uncommitted changes (`git status`), then remove it with `git worktree remove <path>` and tidy up with `git worktree prune`. Commits and branches stay in your main repository.",
    where: ["%USERPROFILE%\\.cursor\\worktrees", "%USERPROFILE%\\.codex\\worktrees"],
    safe: "Review before deleting",
    why: "A worktree's commits and branches stay in your main repository, but uncommitted changes in it would be lost.",
    steps: ["Open a terminal in your main repository.", "Run `git worktree list`.", "In each worktree you want to remove, run `git status` and make sure it is clean.", "Run `git worktree remove <path>`, then `git worktree prune`."],
    commands: ["git worktree list", "git worktree remove <path>", "git worktree prune"],
    inApp: "PC Intelligence offers a worktree only when Git reports no uncommitted changes, checks again right before moving it, and keeps locked worktrees protected.",
    faqs: [{ q: "Where does Cursor store worktrees?", a: "In %USERPROFILE%\\.cursor\\worktrees, one folder per repository and agent run." }],
    related: ["claude-code-disk-space", "codex-sessions-disk-space"],
  },
  {
    slug: "clear-temp-files-windows-11",
    title: "How to safely delete temporary files on Windows 11 and 10",
    description: "What is in %TEMP%, whether it is safe to delete, and how to clean it with Storage Sense or PC Intelligence.",
    tool: "Windows",
    answer: "Open Settings → System → Storage → Temporary files and remove Temporary files, or press Win + R, type %TEMP% and delete old files. It is safe: programs only keep short-lived working files there, and files still in use are locked and skipped.",
    where: ["%TEMP% (usually %LOCALAPPDATA%\\Temp)"],
    safe: "Safe to delete",
    why: "Programs put short-lived working files here; anything still in use is locked and is skipped automatically.",
    steps: ["Open Settings → System → Storage → Temporary files.", "Tick Temporary files and click Remove files.", "Or press Win + R, type %TEMP%, and delete files older than a few days."],
    inApp: "PC Intelligence only offers temporary files unchanged for 2 days, skips anything in use, and moves them to the quarantine so you can undo the cleanup.",
    faqs: [{ q: "Is it safe to delete everything in the Temp folder?", a: "Mostly. Files in use cannot be deleted and are skipped; very recent files may belong to an installer that is still running, so leaving files from the last day or two is safest." }],
    related: ["delete-crash-dumps-windows", "clear-browser-cache-chrome-edge"],
  },
  {
    slug: "delete-crash-dumps-windows",
    title: "Can I delete crash dump files (.dmp) on Windows?",
    description: "What %LOCALAPPDATA%\\CrashDumps contains, why .dmp files get large, and when it is safe to delete them.",
    tool: "Windows",
    answer: "Yes. Application crash dumps (.dmp files in %LOCALAPPDATA%\\CrashDumps) are only useful for diagnosing a past crash; no program needs them to run. Delete them once you are not investigating that crash any more.",
    where: ["%LOCALAPPDATA%\\CrashDumps"],
    safe: "Safe to delete",
    why: "Only useful for diagnosing an old crash; no program needs them to run.",
    steps: ["Press Win + R, type %LOCALAPPDATA%\\CrashDumps and press Enter.", "Delete .dmp files you no longer need."],
    inApp: "PC Intelligence offers crash dumps older than 7 days, and Windows Error Reporting files, restorably.",
    faqs: [{ q: "Why are .dmp files so large?", a: "A dump contains the crashed program's memory, which can be hundreds of megabytes." }],
    related: ["clear-temp-files-windows-11"],
  },
  {
    slug: "clear-browser-cache-chrome-edge",
    title: "How to clear the Chrome and Edge cache without losing history or passwords",
    description: "Clear only the browser cache in Chrome, Edge or Brave on Windows — keep history, passwords and cookies.",
    tool: "Chrome, Edge, Brave",
    answer: "Press Ctrl + Shift + Delete in the browser, choose \"Cached images and files\" only, and clear. History, passwords and cookies stay as long as their boxes are unticked. The cache is downloaded again as you browse.",
    where: ["%LOCALAPPDATA%\\Google\\Chrome\\User Data\\<profile>\\Cache", "%LOCALAPPDATA%\\Microsoft\\Edge\\User Data\\<profile>\\Cache"],
    safe: "Safe to delete",
    why: "Caches are re-downloaded as you browse. Close the browser first; folders it is using are skipped.",
    steps: ["Press Ctrl + Shift + Delete.", "Select \"Cached images and files\" only.", "Choose a time range and click Clear data."],
    inApp: "PC Intelligence cleans web, code and GPU caches of every Chromium browser profile and Firefox — never history, passwords, cookies, extensions or settings.",
    faqs: [{ q: "Will clearing the cache log me out of websites?", a: "No, not if you only clear cached images and files. Cookies keep you signed in." }],
    related: ["clear-temp-files-windows-11"],
  },
  {
    slug: "playwright-browsers-disk-space",
    title: "How to remove old Playwright browsers on Windows",
    description: "Playwright keeps every browser build it downloads in %LOCALAPPDATA%\\ms-playwright. How to remove old versions.",
    tool: "Playwright",
    answer: "Run `npx playwright uninstall --all` to remove all downloaded browsers, then `npx playwright install` in the project you use. Old browser builds in %LOCALAPPDATA%\\ms-playwright pile up after upgrades.",
    where: ["%LOCALAPPDATA%\\ms-playwright"],
    safe: "Review before deleting",
    why: "Re-downloaded by `npx playwright install`; keep the version your projects use.",
    steps: ["Open a terminal in your project.", "Run the commands below."],
    commands: ["npx playwright uninstall --all", "npx playwright install"],
    inApp: "PC Intelligence offers Playwright browser builds unchanged for 30 days for review.",
    faqs: [{ q: "Is it safe to delete the ms-playwright folder?", a: "Yes; Playwright downloads browsers again with `npx playwright install`, which needs a network connection." }],
    related: ["clear-npm-cache-windows", "delete-node-modules-folders"],
  },
]

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug)
