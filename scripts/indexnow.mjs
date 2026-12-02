// Submits site URLs to IndexNow (Bing, Yandex, Seznam, Naver, ...).
//
//   npm run indexnow                      submit every URL in public/sitemap.xml
//   npm run indexnow -- /nexboard /       submit only these paths (or full URLs)
//
// Run it after a deploy is live: search engines fetch the key file from the
// live site to verify ownership before accepting the URLs.

import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"

const HOST = "adeelatta.dev"
const ORIGIN = `https://${HOST}`
// Must match public/<KEY>.txt, whose content is the key itself.
const KEY = "47d6f9c3dbd65b364d76e2378ca0fb70"
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`
const ENDPOINT = "https://api.indexnow.org/indexnow"

async function sitemapUrls() {
  const path = fileURLToPath(new URL("../public/sitemap.xml", import.meta.url))
  const xml = await readFile(path, "utf8")
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1])
}

// Sets the exit code instead of calling process.exit(), which can crash Node on
// Windows while fetch sockets are still closing.
const fail = () => void (process.exitCode = 1)

async function main() {
  const args = process.argv.slice(2)
  const urlList = args.length
    ? args.map((a) => new URL(a, ORIGIN).href)
    : await sitemapUrls()

  const foreign = urlList.filter((u) => new URL(u).host !== HOST)
  if (foreign.length) {
    console.error(`Not on ${HOST}:\n  ${foreign.join("\n  ")}`)
    return fail()
  }
  if (!urlList.length) {
    console.error("No URLs to submit.")
    return fail()
  }

  const keyCheck = await fetch(KEY_LOCATION)
  const liveKey = keyCheck.ok ? (await keyCheck.text()).trim() : ""
  if (liveKey !== KEY) {
    console.error(
      `Key file is not live at ${KEY_LOCATION} (HTTP ${keyCheck.status}). Deploy first, then rerun.`,
    )
    return fail()
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  })

  // 200 = accepted, 202 = accepted, key validation pending.
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow accepted ${urlList.length} URL(s) (HTTP ${res.status}).`)
  } else {
    console.error(`IndexNow rejected the submission: HTTP ${res.status} ${await res.text()}`)
    return fail()
  }
}

await main()
