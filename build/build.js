// Gera o ramonguiarj.com pronto para o Google (HTML já montado) em português, inglês e espanhol.
// Na Vercel: prep.js baixa site/ e build/ desta pasta do GitHub e roda este arquivo -> pasta out/
// Preços e passeios continuam em site/data.js.
const fs = require("fs"), path = require("path");
const { JSDOM } = require("jsdom");
const C = require("./content.js");
const SITE = "https://ramonguiarj.com";
const OUT = path.join(process.cwd(), "out");
const appJs = fs.readFileSync("src/app.js", "utf8");
const dataJs = fs.readFileSync("src/data.js", "utf8");
// Versão nos endereços dos scripts: o navegador que guardou um app.js antigo busca o novo
const VER = require("crypto").createHash("sha1").update(appJs + dataJs).digest("hex").slice(0, 10);
const LANGS = ["pt", "en", "es"];
const PATHS = {
  pt: { tour: "/passeios/", shoot: "/ensaio-fotografico/", transfer: "/transfer/", home: "/" },
  en: { tour: "/en/tours/", shoot: "/en/photo-shoot/", transfer: "/en/transfer/", home: "/en/" },
  es: { tour: "/es/tours/", shoot: "/es/sesion-de-fotos/", transfer: "/es/transfer/", home: "/es/" }
};
const LOCALE = { pt: "pt_BR", en: "en_US", es: "es_ES" };
const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const slug = n => n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = v => "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const urls = [];

function run(lang) {
  const dom = new JSDOM('<!DOCTYPE html><html><body><div id="app"></div></body></html>', { url: SITE + "/", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.matchMedia = () => ({ matches: false });
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLElement.prototype.scrollTo = () => {};
  w.RG_LANG = lang;
  w.eval(dataJs); w.eval(appJs);
  return dom;
}
const clean = html => html.replace(/class="([^"]*\b)rv\b([^"]*)"/g, 'class="$1rv in$2"');
const ld = o => '<script type="application/ld+json">' + JSON.stringify(Object.assign({ "@context": "https://schema.org" }, o)).replace(/</g, "\\u003c") + "</script>";
const alternates = paths => Object.entries(paths).map(([l, p]) => '<link rel="alternate" hreflang="' + HTML_LANG[l] + '" href="' + SITE + p + '">').join("") + '<link rel="alternate" hreflang="x-default" href="' + SITE + paths.pt + '">';

const business = {
  "@type": "TravelAgency", "@id": SITE + "/#empresa", name: "Ramon Guia RJ", url: SITE, image: SITE + "/img/ramon-cristo.jpg", logo: SITE + "/img/logo.png",
  telephone: "+55 21 96662-6398",
  address: { "@type": "PostalAddress", addressLocality: "Rio de Janeiro", addressRegion: "RJ", addressCountry: "BR" },
  areaServed: "Rio de Janeiro", availableLanguage: ["Portuguese", "English", "Spanish"],
  founder: { "@type": "Person", name: "Ramon Viana", jobTitle: "Guia de turismo e fotógrafo" },
  sameAs: ["https://www.instagram.com/ramonguiarj/", "https://www.tiktok.com/@ramonguiarj", "https://g.co/kgs/GFY3wLH"]
};
const provider = { "@type": "TravelAgency", "@id": SITE + "/#empresa", name: "Ramon Guia RJ", url: SITE, telephone: "+55 21 96662-6398" };

function page({ lang, title, desc, canonical, image, head, body, scripts }) {
  urls.push(canonical.replace(SITE, ""));
  return '<!DOCTYPE html><html lang="' + HTML_LANG[lang] + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    "<title>" + esc(title) + '</title>\n<meta name="description" content="' + esc(desc) + '">\n<link rel="canonical" href="' + canonical + '">' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Ramon Guia RJ"><meta property="og:title" content="' + esc(title) + '"><meta property="og:description" content="' + esc(desc) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + image + '"><meta property="og:locale" content="' + LOCALE[lang] + '"><meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="theme-color" content="#0a2620"><link rel="icon" href="/img/logo.png"><link rel="apple-touch-icon" href="/img/logo.png"><link rel="stylesheet" href="/app.css"><style>.hero h1 .kw{display:block;font-size:15px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;font-style:normal;color:var(--lime,#9bff1f);margin-bottom:10px;line-height:1.3}.cmpct .det{display:none}.featw h2{margin-bottom:18px}.pts{display:inline-block;font-size:12px;font-weight:800;background:var(--lime);color:#0a2620;padding:3px 10px;border-radius:999px;margin:4px 0 2px;letter-spacing:.02em;vertical-align:middle} h3 .pts,td .pts{margin-left:8px} .chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 14px} .chips span,.chips button{font-size:12px;background:rgba(242,236,214,.08);color:var(--cream);border:1px solid rgba(242,236,214,.18);padding:5px 10px;border-radius:999px;font-weight:600} .chips.pick button{font-size:13px;padding:7px 11px;cursor:pointer} .chips.pick button.on{background:var(--lime);color:#0a2620;border-color:var(--lime)} .chips.pick button:disabled{opacity:.35} .pkopts{display:grid;grid-template-columns:1fr 1fr;gap:12px} .pko{border:2px solid rgba(155,255,31,.5);border-radius:16px;padding:14px} .pkn b{display:block;font-size:24px;color:var(--lime);line-height:1.1} .pkn span{font-size:14px;font-weight:700} .pkp{margin:6px 0 10px;font-size:14px} .pko .row{flex-wrap:wrap;gap:6px} @media (max-width:420px){.pkopts{grid-template-columns:1fr}}</style>\n' + (head || "") +
    "</head><body>" + body + (scripts || "") + '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.rgClick=function(k){try{var r="/clique/whatsapp-"+String(k).replace(/[^a-z0-9-]/gi,"").slice(0,40);window.va("pageview",{route:r,path:r})}catch(e){}};document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest(\'a[href^="https://wa.me/"]\');if(!a)return;var k=a.getAttribute("data-wa")||(location.pathname.split("/").filter(Boolean).pop()||"inicio");window.rgClick(k)},true);</script><script defer src="/_vercel/insights/script.js"></script></body></html>\n';
}
function write(p, html) { const dir = path.join(OUT, p); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, "index.html"), html); }

// ---------- dados renderizados pelo próprio app, em cada idioma ----------
const D = run("pt").window.RG_DATA;
const R = {};
for (const lang of LANGS) {
  const dom = run(lang), doc = dom.window.document, cards = {};
  for (const c of ["passeios", "pacotes", "trilhas"]) {
    doc.querySelector('[data-tab="' + c + '"]').click();
    doc.querySelectorAll("[id^='t-']").forEach(el => {
      const html = el.classList.contains("vv") ? '<article class="tc rv in">' + el.innerHTML + "</article>" : clean(el.outerHTML);
      cards[el.id.slice(2)] = html.replace(/<div class="vtog">[\s\S]*?<\/div>/, "");
    });
  }
  doc.querySelector('[data-tab="passeios"]').click();
  R[lang] = {
    cards,
    pay: doc.querySelector(".pay").innerHTML,
    cad: doc.querySelector(".about .cad").innerHTML.replace(/<br\s*\/?>/g, " · ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&"),
    faq: [...doc.querySelectorAll(".faq details")].map(d => ({ "@type": "Question", name: d.querySelector("summary").textContent, acceptedAnswer: { "@type": "Answer", text: d.querySelector("p").textContent } }))
  };
  doc.querySelectorAll(".mq, .modal, .slides img:not(.on)").forEach(e => e.remove());
  R[lang].home = clean(doc.getElementById("app").innerHTML);
  dom.window.close();
}

const wa = t => "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(t);
const waIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';
const groups = {};
D.tours.forEach(t => (groups[slug(t.name)] = groups[slug(t.name)] || []).push(t));
const name = (s, lang) => (C.names[s] && C.names[s][lang]) || groups[s][0].name;

function topbar(lang, paths) {
  const L = C.ui[lang];
  return '<div class="topbar"><a href="' + PATHS[lang].home + '"><img src="/img/logo.png" alt="Ramon Guia RJ"></a><div class="lg">' +
    LANGS.map(l => '<a href="' + paths[l] + '" class="' + (l === lang ? "on" : "") + '" hreflang="' + HTML_LANG[l] + '">' + l.toUpperCase() + "</a>").join("") +
    '</div><a href="' + PATHS[lang].home + '#catalogo">' + L.allTours + "</a></div>";
}
function footer(lang, msg) {
  const L = C.ui[lang];
  const links = Object.keys(groups).map(k => '<a href="' + PATHS[lang].tour + k + '/">' + esc(name(k, lang)) + "</a>").join("") +
    '<a href="' + PATHS[lang].shoot + '">' + esc(C.shoot[lang].short) + '</a><a href="' + PATHS[lang].transfer + '">Transfer</a>';
  return '<footer><img src="/img/logo.png" alt=""><p>Ramon Guia RJ · Rio de Janeiro<br><a href="https://www.instagram.com/ramonguiarj/">Instagram @ramonguiarj</a> · <a href="https://www.tiktok.com/@ramonguiarj">TikTok @ramonguiarj</a> · <a href="' + esc(wa(L.hi)) + '">(21) 96662-6398</a></p><nav class="flinks">' + links + "</nav></footer>" +
    '<div class="sbar"><a class="btn" href="' + PATHS[lang].home + '#catalogo">' + L.seeTours + '</a><a class="btn wa" href="' + esc(wa(msg)) + '">' + waIcon + " WhatsApp</a></div>";
}
const crumbs = (lang, label, url) => ({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: C.ui[lang].home, item: SITE + PATHS[lang].home }, { "@type": "ListItem", position: 2, name: label, item: url }] });

// ---------- páginas iniciais ----------
for (const lang of LANGS) {
  const h = C.home[lang], home = {};
  LANGS.forEach(l => (home[l] = PATHS[l].home));
  write(PATHS[lang].home, page({
    lang, title: h.title, desc: h.desc, canonical: SITE + PATHS[lang].home, image: SITE + "/img/ramon-cristo.jpg",
    head: '<link rel="preload" as="image" href="/img/hero.jpg">' + alternates(home) + ld({ "@graph": [business, { "@type": "WebSite", name: "Ramon Guia RJ", url: SITE + PATHS[lang].home, inLanguage: HTML_LANG[lang] }, { "@type": "FAQPage", mainEntity: R[lang].faq }] }),
    body: '<div id="app">' + R[lang].home + "</div>",
    scripts: (lang === "pt" ? "" : '<script>window.RG_LANG="' + lang + '";try{if(!/[?&]lang=/.test(location.search))localStorage.setItem("rg-lang","' + lang + '")}catch(e){}</script>') + '<script src="/data.js?v=' + VER + '"></script><script src="/app.js?v=' + VER + '"></script>'
  }));
}

// ---------- uma página por passeio, em cada idioma ----------
for (const [s, tours] of Object.entries(groups)) {
  const prices = tours.flatMap(t => (t.variants ? t.variants.flatMap(v => v.rows) : t.rows)).map(r => r[1]).filter(v => v != null);
  const low = Math.min(...prices), high = Math.max(...prices);
  const isTrail = tours[0].cat === "trilhas";
  const galKey = tours[0].gal, galKeys = [...new Set(tours.map(t => t.gal))];
  const paths = {};
  LANGS.forEach(l => (paths[l] = PATHS[l].tour + s + "/"));
  for (const lang of LANGS) {
    const L = C.ui[lang], nm = name(s, lang), intro = (C.intro[s] || {})[lang] || "";
    const title = (isTrail ? L.trailTitle : L.tourTitle).replace("{n}", nm) + " | Ramon Guia RJ";
    const desc = (isTrail ? L.trailDesc : L.tourDesc).replace("{n}", nm).replace("{p}", money(low));
    const ptsTxt = tours[0].pts ? " (" + tours[0].pts + " " + { pt: "pontos", en: "spots", es: "puntos" }[lang] + ")" : "";
    const msg = L.bookMsg.replace("{n}", nm + ptsTxt);
    const cardsHtml = tours.map(t => {
      const label = tours.length > 1 ? " — " + (D.cats[t.cat][lang] || D.cats[t.cat].pt) : "";
      return (R[lang].cards[t.id] || "")
        .replace(/<div class="ph">[\s\S]*?<div class="bd">/, '<div class="bd">')
        .replace(/<h3><a class="tl"[^>]*>[^<]*<\/a><\/h3>/, () => "<h2>" + esc(nm + label) + "</h2>")
        .replace(/<a class="btn ghost sm tv"[^>]*>[^<]*<\/a>/, "")
        .replace(/<button class="btn sm" data-book="[^"]*">[^<]*<\/button>/, () => '<a class="btn sm" href="' + esc(wa(L.bookMsg.replace("{n}", nm + ptsTxt + label.replace(" — ", " · ")))) + '">' + waIcon + " " + L.book + "</a>");
    }).join("");
    let gal = "";
    let k = 0;
    for (const g of galKeys) for (let i = 1; i <= ((D.galleries || {})[g] || 1); i++) gal += '<img loading="' + (k++ ? "lazy" : "eager") + '" src="/img/g-' + g + "-" + i + '.jpg" alt="' + esc(nm) + " — " + L.photo + " " + k + '">';
    const canonical = SITE + paths[lang];
    const body = topbar(lang, paths) +
      '<section class="page" style="padding-top:20px"><div class="wrap"><p class="crumb"><a href="' + PATHS[lang].home + '">' + L.home + '</a> › <a href="' + PATHS[lang].home + '#catalogo">' + L.tours + "</a> › " + esc(nm) + "</p>" +
      "<h1>" + esc(nm) + (tours[0].pts ? ' <span class="pts">' + tours[0].pts + " " + { pt: "pontos", en: "spots", es: "puntos" }[lang] + "</span>" : "") + '</h1><p class="intro">' + esc(intro) + "</p>" +
      '<p class="price">' + L.from + " <b>" + money(low) + "</b> " + L.pp + "</p>" +
      '<div class="row"><a class="btn" href="' + esc(wa(msg)) + '">' + waIcon + " " + L.bookWa + '</a><a class="btn ghost" href="https://g.co/kgs/GFY3wLH">' + L.reviews + "</a></div>" +
      '<div class="gal">' + gal + "</div>" +
      '<div class="grid-t">' + cardsHtml + "</div>" +
      '<div class="pay">' + R[lang].pay + "<br><br>" + esc(R[lang].cad) + ' · <a href="https://cadastur.turismo.gov.br/" target="_blank" rel="noopener">Cadastur ↗</a> · <a href="' + PATHS[lang].home + '">' + L.faq + "</a></div>" +
      "</div></section>" + footer(lang, msg);
    const trip = {
      "@type": "TouristTrip", name: nm, description: intro || desc, url: canonical, image: SITE + "/img/g-" + galKey + "-1.jpg", inLanguage: HTML_LANG[lang], provider,
      offers: { "@type": "AggregateOffer", priceCurrency: "BRL", lowPrice: low.toFixed(2), highPrice: high.toFixed(2), availability: "https://schema.org/InStock", url: canonical }
    };
    write(paths[lang], page({ lang, title, desc, canonical, image: SITE + "/img/g-" + galKey + "-1.jpg", head: alternates(paths) + ld({ "@graph": [trip, crumbs(lang, nm, canonical)] }), body }));
  }
}

// ---------- ensaio fotográfico e transfer ----------
function simplePage(kind) {
  const paths = {};
  LANGS.forEach(l => (paths[l] = PATHS[l][kind]));
  for (const lang of LANGS) {
    const X = C[kind][lang], L = C.ui[lang], canonical = SITE + paths[lang];
    const imgs = (C[kind].images || []).map((f, i) => '<img loading="' + (i ? "lazy" : "eager") + '" src="/img/' + f + '.jpg" alt="' + esc(X.h1) + '">').join("");
    const body = topbar(lang, paths) +
      '<section class="page" style="padding-top:20px"><div class="wrap"><p class="crumb"><a href="' + PATHS[lang].home + '">' + L.home + "</a> › " + esc(X.short) + "</p>" +
      "<h1>" + esc(X.h1) + '</h1><p class="intro">' + esc(X.intro) + "</p>" +
      (X.price ? '<p class="price">' + X.price + "</p>" : "") +
      '<div class="row"><a class="btn" href="' + esc(wa(X.msg)) + '">' + waIcon + " " + X.cta + '</a><a class="btn ghost" href="https://g.co/kgs/GFY3wLH">' + L.reviews + "</a></div>" +
      (C[kind].rates ? C[kind].rates.map(g => '<h2 style="font-size:22px;margin:22px 0 6px">' + esc(g.ap) + '</h2><table class="pr"><tr>' + X.tbl.h.map(x => "<th>" + esc(x) + "</th>").join("") + "</tr>" + g.rows.map(r => "<tr><td>" + esc(X.tbl[r[0]]) + "</td>" + r.slice(1).map(v => '<td class="v">' + money(v) + "</td>").join("") + "</tr>").join("") + "</table>").join("") + '<p class="info" style="color:var(--muted);font-size:14px">' + esc(X.tbl.per) + "</p>" : "") +
      '<ul class="incl">' + X.items.map(i => "<li>" + esc(i) + "</li>").join("") + "</ul>" +
      (imgs ? '<div class="gal">' + imgs + "</div>" : "") +
      (X.note ? '<div class="pay">' + esc(X.note) + "<br><br>" + esc(R[lang].cad) + "</div>" : "") +
      "</div></section>" + footer(lang, X.msg);
    const svc = { "@type": "Service", name: X.h1, description: X.intro, url: canonical, provider, areaServed: "Rio de Janeiro", serviceType: X.short };
    if (C[kind].price) svc.offers = { "@type": "Offer", priceCurrency: "BRL", price: C[kind].price.toFixed(2), url: canonical };
    write(paths[lang], page({ lang, title: X.title, desc: X.desc, canonical, image: SITE + "/img/" + ((C[kind].images || [])[0] || "ramon-cristo") + ".jpg", head: alternates(paths) + ld({ "@graph": [svc, crumbs(lang, X.short, canonical)] }), body }));
  }
}
simplePage("shoot");
simplePage("transfer");

// ---------- página de links do chaveiro NFC ----------
if (C.linksPage) write("/links/", C.linksPage);

// ---------- sitemap e robots ----------
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => "<url><loc>" + SITE + u + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") + "\n</urlset>\n");
fs.writeFileSync(path.join(OUT, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "/sitemap.xml\n");
// app.js e data.js da mesma versão (arquivos no out/ têm prioridade sobre os rewrites do vercel.json)
fs.writeFileSync(path.join(OUT, "app.js"), appJs);
fs.writeFileSync(path.join(OUT, "data.js"), dataJs);
console.log("ok", urls.length, "páginas");
process.exit(0);
