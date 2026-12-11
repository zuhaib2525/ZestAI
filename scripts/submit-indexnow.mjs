import { readdir, readFile } from "node:fs/promises";

const origin = "https://www.zestai.in";
const keyFiles = (await readdir("public")).filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name));

if (keyFiles.length !== 1) {
  throw new Error("Expected exactly one public IndexNow key file in public/.");
}

const keyFile = keyFiles[0];
const key = (await readFile(`public/${keyFile}`, "utf8")).trim();
if (key !== keyFile.slice(0, -4)) {
  throw new Error("The public IndexNow key file name and contents do not match.");
}

const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
if (!sitemapResponse.ok) throw new Error(`Could not read production sitemap: HTTP ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].trim());
if (urlList.length === 0) throw new Error("Production sitemap contains no URLs.");

const submission = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(origin).host,
    key,
    keyLocation: `${origin}/${keyFile}`,
    urlList,
  }),
});

if (!submission.ok) throw new Error(`IndexNow rejected the sitemap URLs: HTTP ${submission.status}`);
console.log(`IndexNow accepted ${urlList.length} canonical URLs from the production sitemap (HTTP ${submission.status}).`);
