// Baixa do GitHub (via jsDelivr) a versão fixada do site e do gerador. Troque COMMIT para publicar outra versão.
const fs = require("fs");
const COMMIT = process.env.SITE_COMMIT || "COMMIT_AQUI";
const CDN = "https://cdn.jsdelivr.net/gh/ramonguiarj/cat-logos-@" + COMMIT + "/";
const FILES = { "src/data.js": "site/data.js", "src/app.js": "site/app.js", "build.js": "build/build.js", "content.js": "build/content.js" };
(async () => {
  fs.mkdirSync("src", { recursive: true });
  for (const [to, from] of Object.entries(FILES)) {
    const r = await fetch(CDN + from); if (!r.ok) throw new Error(from + " " + r.status);
    fs.writeFileSync(to, await r.text());
  }
  console.log("prep ok", COMMIT);
})().catch(e => { console.error(e); process.exit(1); });
