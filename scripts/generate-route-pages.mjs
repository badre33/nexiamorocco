import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const waMessages = JSON.parse(await readFile(join(projectRoot, "src/data/whatsapp.json"), "utf8"));
const distRoot = join(projectRoot, "dist");
const template = await readFile(join(distRoot, "index.html"), "utf8");
const buildDateTag = /<meta name="nexia-build-date" content="(\d{4}-\d{2}-\d{2})"\s*\/?>/;
const buildDate = template.match(buildDateTag)?.[1];
if (!buildDate) throw new Error("Missing article publication date in the Vite build");

async function loadData(file) {
  const source = await readFile(join(projectRoot, file), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const { articleData } = await loadData("src/data/articleData.ts");
const routeConfig = JSON.parse(await readFile(join(projectRoot, "src/seo/routes.json"), "utf8"));
const articlePrefix = "/perspectives-mondiales/";
const routes = Object.fromEntries(Object.entries(routeConfig).filter(([path]) => {
  if (!path.startsWith(articlePrefix)) return true;
  const article = articleData[path.slice(articlePrefix.length)];
  return !article?.isoDate || article.isoDate <= buildDate;
}));
const homeImages = JSON.parse(await readFile(join(projectRoot, "src/data/homeImages.json"), "utf8"));
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)
  ?.find(link => link.includes('href="/assets/'));
const stylesheetPath = stylesheet?.match(/href="([^"]+)"/)?.[1];
const homeStyles = stylesheetPath ? await readFile(join(distRoot, stylesheetPath.slice(1)), "utf8") : null;
const siteUrl = "https://nexiamorocco.com";
const serviceModule = await loadData("src/data/servicePages.ts");
const servicePages = serviceModule.servicePages;
const servicePageBySlug = new Map(servicePages.map((page) => [page.slug, page]));
const languageAlternates = JSON.parse(await readFile(join(projectRoot, "src/seo/language-alternates.json"), "utf8"));

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const routeHref = (slug) => `${siteUrl}/${slug}/`;

function renderList(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderStaticContent(path, seo) {
  if (!seo.robots.startsWith("index")) return "";

  const slug = path.slice(1);
  const service = servicePageBySlug.get(slug);
  const navigation = `
    <nav aria-label="Navigation principale">
      <a href="${siteUrl}/">Accueil</a>
      <a href="${siteUrl}/domaines-expertise/">Domaines d'expertise</a>
      <a href="${siteUrl}/a-propos/">À propos</a>
      <a href="${siteUrl}/perspectives-mondiales/">Perspectives</a>
      <a href="${siteUrl}/contact/">Contact</a>
    </nav>`;
  // TODO bascule messagerie
  const footer = `
    <footer>
      <p><strong>Nexia Morocco</strong></p>
      <address>Beauséjour Lot Amina Rue Madiak Toudgha n°43 Hay Essalam, Casablanca, Maroc</address>
      <p><a href="tel:+212522364377">+212 5 22 36 43 77</a> · <a href="mailto:contact@nexiafiducia.ma">contact@nexiafiducia.ma</a></p>
    </footer>`;

  if (!service) {
    const heading = seo.h1 ?? seo.title.split(" | ")[0];
    return `<div class="seo-static-shell">
      <header><a class="seo-brand" href="${siteUrl}/" aria-label="Nexia Morocco — Accueil">Nexia Morocco</a>${navigation}</header>
      <main>
        <p class="seo-eyebrow">Audit · Expertise comptable · Fiscalité · Conseil</p>
        <h1>${escapeHtml(seo.officeAddress ? seo.h1 : heading)}</h1>
        <p class="seo-lead">${escapeHtml(seo.officeIntro ?? seo.description)}</p>
        ${seo.officeAddress ? `
          <address>${escapeHtml(seo.officeAddress.streetAddress)}, ${escapeHtml(seo.officeAddress.addressLocality)}</address>
          <p><a class="seo-cta" href="tel:${seo.officePhone.number}">Appeler le ${escapeHtml(seo.officePhone.label)}</a>
            <a class="seo-cta" href="https://wa.me/212699024526?text=${encodeURIComponent(waMessages["/bureau-tanger/"])}">WhatsApp</a></p>
          <section><h2>Nos services</h2><ul>
            ${servicePages.map(({ slug, title }) => `<li><a href="${routeHref(slug)}">${escapeHtml(title)}</a></li>`).join("")}
          </ul></section>
          <section><h2>Questions fréquentes</h2>
            ${seo.officeFaq.map(({ question, answer }) => `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`).join("")}
          </section>` : ""}
        <p><a class="seo-cta" href="${siteUrl}/contact/">Échanger avec un expert</a></p>
      </main>${footer}
    </div>`;
  }

  const related = service.related.map((relatedSlug) => {
    const relatedPage = servicePageBySlug.get(relatedSlug);
    return `<li><a href="${routeHref(relatedSlug)}">${escapeHtml(relatedPage?.title ?? relatedSlug)}</a></li>`;
  }).join("");

  return `<div class="seo-static-shell">
    <header><a class="seo-brand" href="${siteUrl}/" aria-label="Nexia Morocco — Accueil">Nexia Morocco</a>${navigation}</header>
    <main>
      <nav class="seo-breadcrumb" aria-label="Fil d'Ariane"><a href="${siteUrl}/">Accueil</a> / <a href="${siteUrl}/domaines-expertise/">Domaines d'expertise</a> / <span>${escapeHtml(service.title)}</span></nav>
      <p class="seo-eyebrow">${escapeHtml(service.eyebrow)}</p>
      <h1>${escapeHtml(service.title)}</h1>
      <p class="seo-lead">${escapeHtml(service.intro)}</p>
      <p><a class="seo-cta" href="${siteUrl}/contact/?service=${encodeURIComponent(service.serviceValue)}">Parler à un expert</a></p>
      <section><h2>Quand nous solliciter</h2>${renderList(service.situations)}</section>
      <section><h2>Notre accompagnement</h2>${renderList(service.services)}</section>
      <section><h2>Une méthode claire, du cadrage à la restitution</h2>
        <ol>${service.process.map((step) => `<li><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></li>`).join("")}</ol>
      </section>
      <section><h2>Livrables</h2>${renderList(service.deliverables)}</section>
      <section><h2>Questions fréquentes</h2>
        ${service.faq.map((item) => `<article><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></article>`).join("")}
      </section>
      <section><h2>Expertises complémentaires</h2><ul>${related}</ul></section>
      <section><h2>Parlons de votre projet au Maroc</h2><p>Décrivez votre besoin à notre équipe. Nous vous recontactons pour cadrer les enjeux, le calendrier et les livrables attendus.</p><p><a class="seo-cta" href="${siteUrl}/contact/?service=${encodeURIComponent(service.serviceValue)}">Demander un premier échange</a></p></section>
    </main>${footer}
  </div>`;
}

const staticStyles = `<style id="seo-static-styles">
  .seo-static-shell{font-family:Arial,sans-serif;color:#171717;line-height:1.6;max-width:1180px;margin:auto;padding:0 24px}.seo-static-shell header{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px 0;border-bottom:1px solid #ddd}.seo-static-shell nav{display:flex;flex-wrap:wrap;gap:18px}.seo-static-shell a{color:#493078}.seo-brand{font-size:1.35rem;font-weight:700;text-decoration:none}.seo-static-shell main{max-width:850px;padding:64px 0}.seo-static-shell h1{font-size:clamp(2.25rem,6vw,4.5rem);line-height:1.05;margin:.2em 0}.seo-static-shell h2{font-size:1.7rem;margin-top:2.5em}.seo-static-shell h3{font-size:1.1rem;margin-bottom:.2em}.seo-eyebrow{text-transform:uppercase;letter-spacing:.08em;color:#69518f;font-weight:700}.seo-lead{font-size:1.25rem;max-width:760px}.seo-cta{display:inline-block;background:#493078;color:#fff!important;padding:12px 20px;text-decoration:none;font-weight:700}.seo-breadcrumb{font-size:.9rem;margin-bottom:28px}.seo-static-shell li{margin:.55em 0}.seo-static-shell footer{border-top:1px solid #ddd;padding:32px 0 48px}.seo-static-shell address{font-style:normal}@media(max-width:760px){.seo-static-shell header{align-items:flex-start;flex-direction:column}.seo-static-shell main{padding:40px 0}}
</style>`;

function replaceMeta(html, selector, value) {
  const escaped = escapeHtml(value);
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+[^>]*${escapedSelector}[^>]*>`, "i");
  return pattern.test(html)
    ? html.replace(pattern, `<meta ${selector} content="${escaped}" />`)
    : html.replace("</head>", `    <meta ${selector} content="${escaped}" />\n  </head>`);
}

function renderSitemap() {
  const standaloneRoutes = ["/honoraires-expert-comptable-casablanca"];
  const indexablePaths = [
    ...Object.entries(routes)
      .filter(([, seo]) => seo.robots.startsWith("index"))
      .map(([path]) => path),
    ...standaloneRoutes
  ];
  const uniquePaths = [...new Set(indexablePaths)].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b, "fr");
  });
  const priorityFor = (path) => {
    if (path === "/") return "1.0";
    if (servicePageBySlug.has(path.slice(1)) || path === "/honoraires-expert-comptable-casablanca") return "0.9";
    if (["/domaines-expertise", "/a-propos", "/equipe-dirigeante"].includes(path)) return "0.8";
    if (path.startsWith("/perspectives-mondiales") || path === "/etudes-de-cas") return "0.7";
    return "0.6";
  };
  const frequencyFor = (path) => {
    if (path === "/" || path === "/perspectives-mondiales") return "weekly";
    if (path === "/contact") return "yearly";
    return "monthly";
  };
  const entries = uniquePaths.map((path) => {
    const loc = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}/`;
    const alternates = languageAlternates[path];
    const languageLinks = alternates
      ? Object.entries({ ...alternates, "x-default": alternates.fr })
          .map(([lang, target]) => `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${siteUrl}${target}/" />`)
          .join("")
      : "";
    return `  <url>\n    <loc>${loc}</loc>${languageLinks}\n    <changefreq>${frequencyFor(path)}</changefreq>\n    <priority>${priorityFor(path)}</priority>\n  </url>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
}

function renderRoute(path, seo) {
  const canonical = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}/`;
  const alternates = languageAlternates[path];
  const frenchUrl = alternates ? `${siteUrl}${alternates.fr}/` : canonical;
  const englishLink = alternates
    ? `\n    <link rel="alternate" hreflang="en" href="${siteUrl}${alternates.en}/" />`
    : "";
  let html = (alternates?.en === path ? template.replace('<html lang="fr">', '<html lang="en">') : template)
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`)
    .replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<link\s+rel=["']alternate["'][^>]*hreflang=["']fr["'][^>]*>/i, `<link rel="alternate" hreflang="fr" href="${frenchUrl}" />${englishLink}`)
    .replace(/<link\s+rel=["']alternate["'][^>]*hreflang=["']x-default["'][^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${frenchUrl}" />`);

  if (path === "/") {
    const heroImage = homeImages["/uploads/622c05eb-5be8-4d65-8337-8b1100601dbb.png"];
    html = html.replace("<head>", `<head>\n    <link rel="preload" as="image" media="(min-width: 640px)" imagesrcset="${heroImage.srcSet}" imagesizes="100vw" fetchpriority="high" />\n    <link rel="preload" as="image" media="(max-width: 639px)" imagesrcset="${heroImage.mobileSrcSet}" imagesizes="100vw" fetchpriority="high" />`);
    if (stylesheet && homeStyles) html = html.replace(stylesheet, () => `<style>${homeStyles}</style>`);
  }

  html = replaceMeta(html, 'name="description"', seo.description);
  html = replaceMeta(html, 'name="robots"', seo.robots);
  html = replaceMeta(html, 'property="og:type"', seo.type);
  html = replaceMeta(html, 'property="og:url"', canonical);
  html = replaceMeta(html, 'property="og:title"', seo.title);
  html = replaceMeta(html, 'property="og:description"', seo.description);
  html = replaceMeta(html, 'name="twitter:url"', canonical);
  html = replaceMeta(html, 'name="twitter:title"', seo.title);
  html = replaceMeta(html, 'name="twitter:description"', seo.description);
  const service = servicePageBySlug.get(path.slice(1));
  if (seo.schemaType === "Service" && service) {
    const schema = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${canonical}#service`,
          name: service.title,
          description: seo.description,
          url: canonical,
          areaServed: { "@type": "Country", name: "Maroc" },
          provider: {
            "@type": "AccountingService",
            "@id": `${siteUrl}/#organization`,
            name: "Nexia Morocco",
            url: siteUrl,
            telephone: "+212522364377",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Beauséjour Lot Amina Rue Madiak Toudgha n°43 Hay Essalam",
              addressLocality: "Casablanca",
              addressCountry: "MA"
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 33.5720521,
              longitude: -7.6589182
            }
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Accueil", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Domaines d'expertise", item: `${siteUrl}/domaines-expertise/` },
            { "@type": "ListItem", position: 3, name: service.title, item: canonical }
          ]
        },
        {
          "@type": "FAQPage",
          mainEntity: service.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer }
          }))
        }
      ]
    }).replaceAll("<", "\\u003c");
    html = html.replace("</head>", `    <script type="application/ld+json">${schema}</script>\n  </head>`);
  }
  if (seo.officeAddress) {
    const officeSchema = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AccountingService",
      "@id": `${canonical}#office`,
      name: "Nexia Morocco, bureau de Tanger",
      url: canonical,
      telephone: seo.officePhone.number,
      address: { "@type": "PostalAddress", ...seo.officeAddress },
    }).replaceAll("<", "\\u003c");
    html = html.replace("</head>", `    <script type="application/ld+json">${officeSchema}</script>\n  </head>`);
  }
  const staticContent = renderStaticContent(path, seo);
  if (staticContent) {
    html = html.replace("</head>", `    ${staticStyles}\n  </head>`);
    html = html.replace(/<div\s+id=["']root["']>\s*<\/div>/i, `<div id="root">${staticContent}</div>`);
  }
  return html;
}

for (const [path, seo] of Object.entries(routes)) {
  if (path === "/") {
    await writeFile(join(distRoot, "index.html"), renderRoute(path, seo));
    continue;
  }
  const output = join(distRoot, path.slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, renderRoute(path, seo));
}

const notFound = renderRoute("/404", {
  title: "Page introuvable | Nexia Morocco",
  description: "La page demandée est introuvable.",
  robots: "noindex, nofollow",
  type: "website",
});
await writeFile(join(distRoot, "404.html"), notFound);
await writeFile(join(distRoot, "sitemap.xml"), renderSitemap());

const hiddenArticles = Object.keys(routeConfig).filter(path => !Object.hasOwn(routes, path));
if (hiddenArticles.length) {
  const llmsPath = join(distRoot, "llms.txt");
  const llms = await readFile(llmsPath, "utf8");
  const publishedLinks = llms.split("\n").filter(line =>
    !hiddenArticles.some(path => line.includes(`](${siteUrl}${path}/)`))
  );
  await writeFile(llmsPath, publishedLinks.join("\n"));
}

for (const [path, seo] of Object.entries(routes)) {
  if (!seo.robots.startsWith("index")) continue;
  const output = path === "/" ? join(distRoot, "index.html") : join(distRoot, path.slice(1), "index.html");
  const generated = await readFile(output, "utf8");
  if (!generated.includes("<main>") || !generated.includes("<h1>")) {
    throw new Error(`Missing crawlable HTML content for ${path}`);
  }
}

console.log(`Generated ${Object.keys(routes).length} route pages, sitemap.xml and 404.html with crawlable HTML fallbacks`);
