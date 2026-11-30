/**
 * Checks the generated SEO files and simulates static hosting:
 * clean URLs, real robots.txt / sitemap.xml, and 404 for unknown paths.
 */
import fs from "fs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

function fail(message) {
  failures.push(message);
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

const vercel = JSON.parse(read("vercel.json"));
if (vercel.rewrites?.length) {
  fail(`vercel.json still has rewrites: ${JSON.stringify(vercel.rewrites)}`);
}
if (vercel.cleanUrls !== true) fail("cleanUrls must be true so /about serves about.html");
if (vercel.trailingSlash !== false) fail("trailingSlash must be false");

const wwwRules = (vercel.redirects || []).filter((rule) =>
  rule.has?.some((item) => item.type === "host" && item.value === "www.theaccessoryconsultant.com")
);
const wwwHome = wwwRules.find((rule) => rule.source === "/");
if (
  !wwwHome ||
  wwwHome.statusCode !== 301 ||
  wwwHome.destination !== "https://theaccessoryconsultant.com/"
) {
  fail("www homepage must 301 to https://theaccessoryconsultant.com/ because /:path* does not match /");
}
const wwwPaths = wwwRules.find((rule) => rule.source === "/:path*");
if (
  !wwwPaths ||
  wwwPaths.statusCode !== 301 ||
  wwwPaths.destination !== "https://theaccessoryconsultant.com/:path*"
) {
  fail("missing 301 from www.theaccessoryconsultant.com/:path* to the apex host");
}
for (const source of [
  "/about-us",
  "/about-us/",
  "/how-it-works",
  "/how-it-works/",
  "/jewelry/earrings",
  "/jewelry/rings",
  "/jewelry/necklaces",
  "/jewelry/bracelets",
  "/jewelry/sets",
]) {
  const rule = (vercel.redirects || []).find((item) => item.source === source);
  if (!rule || rule.statusCode !== 301) fail(`missing 301 for ${source}`);
}

const robots = read("robots.txt");
if (robots.includes("<html") || robots.includes("<!DOCTYPE")) fail("robots.txt is HTML");
if (!robots.includes("Sitemap: https://theaccessoryconsultant.com/sitemap.xml")) {
  fail("robots.txt missing sitemap URL");
}

const sitemap = read("sitemap.xml");
if (!sitemap.startsWith("<?xml")) fail("sitemap.xml is not XML");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (new Set(locs).size !== locs.length) fail("sitemap has duplicate URLs");
if (locs.some((loc) => /\/blogs\/\d+$/.test(loc))) fail("templated blog posts should not be in the sitemap");
const pillarPaths = [
  "/blogs/custom-jewelry-manufacturer-for-us-brands",
  "/blogs/private-label-jewelry-manufacturer-for-us-brands",
  "/blogs/oem-odm-jewelry-manufacturer-for-us-brands",
  "/blogs/low-moq-jewelry-manufacturer-for-us-startups",
  "/blogs/jewelry-cad-manufacturing-for-brand-development",
  "/blogs/gold-vermeil-manufacturer-for-us-brands",
  "/blogs/gold-filled-manufacturer-for-us-d2c-brands",
  "/blogs/jewelry-manufacturer-for-d2c-brands-us",
  "/blogs/solid-gold-silver-custom-manufacturing-for-us-brands",
  "/blogs/how-to-get-a-jewelry-manufacturing-quote-rfq-guide-us",
  "/blogs/jewelry-product-development",
];
for (const pillar of pillarPaths) {
  if (!locs.includes(`https://theaccessoryconsultant.com${pillar}`)) fail(`sitemap missing ${pillar}`);
}
for (const hub of ["/jewelry", "/stones"]) {
  if (!locs.includes(`https://theaccessoryconsultant.com${hub}`)) fail(`sitemap missing ${hub}`);
}
if (!locs.includes("https://theaccessoryconsultant.com/")) fail("sitemap missing homepage");
for (const required of [
  "/about",
  "/services",
  "/blogs",
  "/case-studies",
  "/contact",
  "/get-quote",
  "/process",
  "/jewelry/solid-gold",
  "/stones/natural-diamonds",
  "/case-studies/1",
]) {
  if (!locs.includes(`https://theaccessoryconsultant.com${required}`)) fail(`sitemap missing ${required}`);
}

const bundleName = fs.readdirSync(path.join(root, "assets")).find((file) => /^index-.+\.js$/.test(file));
if (!bundleName) fail("missing compiled bundle");
const bundle = read(`assets/${bundleName}`);
const routes = [...bundle.matchAll(/path:"([^"]+)"/g)].map((match) => match[1]);
for (const route of routes) {
  if (route.includes(":")) continue;
  const file = route === "/" ? "index.html" : `${route.replace(/^\//, "")}.html`;
  if (!fs.existsSync(path.join(root, file))) fail(`missing HTML shell for ${route}`);
}
if (!fs.existsSync(path.join(root, "blogs/1.html"))) fail("missing blog shell");
if (!fs.existsSync(path.join(root, "blogs/205.html"))) fail("missing last blog shell");
if (!fs.existsSync(path.join(root, "case-studies/20.html"))) fail("missing last case study shell");

const home = read("index.html");
const about = read("about.html");
const contact = read("contact.html");
const blog = read("blogs/1.html");
const notFound = read("404.html");

for (const [name, html] of [
  ["home", home],
  ["about", about],
  ["contact", contact],
]) {
  if (!html.includes('rel="canonical"')) fail(`${name} missing canonical`);
  if (!html.includes("og:title")) fail(`${name} missing og:title`);
  if (!html.includes("twitter:card")) fail(`${name} missing twitter card`);
  if (!html.includes('application/ld+json')) fail(`${name} missing JSON-LD`);
  if (!html.includes("+919987911330")) fail(`${name} JSON-LD missing phone`);
  if (!html.includes("info@theaccessoryconsultant.com")) fail(`${name} missing email`);
  if (!html.includes("50 units per design")) fail(`${name} missing confirmed MOQ`);
  if (!html.includes("About 18 days")) fail(`${name} missing confirmed turnaround`);
  if (!html.includes("private label and OEM")) fail(`${name} missing confirmed NDA`);
  if (!html.includes('"addressLocality":"Mumbai"')) fail(`${name} missing Mumbai locality`);
  if (/"streetAddress"/.test(html)) fail(`${name} invented a street address`);
  if (!html.includes("<h1")) fail(`${name} missing h1`);
  if (!html.includes("/assets/seo-runtime.js")) fail(`${name} missing NAP runtime`);
  if (!html.includes("/assets/seo-routes.js")) fail(`${name} missing route meta map`);
  if (!html.includes("__FORMSPREE_FORM_ID__")) fail(`${name} dropped Formspree config`);
  if (!html.includes("AW-18369791593")) fail(`${name} dropped Google Ads tag`);
}

const homeTitle = home.match(/<title>([^<]+)<\/title>/)[1];
const aboutTitle = about.match(/<title>([^<]+)<\/title>/)[1];
if (homeTitle === aboutTitle) fail("homepage and about share a title");
if (!about.includes('href="https://theaccessoryconsultant.com/about"')) fail("about canonical is wrong");
if (!contact.includes("+91 99879 11330")) fail("contact shell missing display phone");
if (contact.includes("jewelcraft") || contact.includes("123 456 7890")) fail("contact shell still has placeholders");
if (!blog.includes("noindex, follow")) fail("templated blog post should be noindex, follow");
if (blog.includes('content="index, follow"')) fail("blog post marked indexable");
if (!fs.existsSync(path.join(root, "blogs/205.html"))) fail("templated blog 205 was removed");

const services = read("services.html");
const quote = read("get-quote.html");
if (!services.includes("Private Label &amp; OEM Jewelry Manufacturing Services")) {
  fail("services title is not the approved meta title");
}
if (!services.includes("MOQ from 50 units, about 18 days CAD to delivery, NDAs offered. Get a quote.")) {
  fail("services description is not the approved meta description");
}
if (!services.includes("Custom Jewelry Manufacturer for Brands, Private Label &amp; OEM")) {
  fail("services shell is missing the approved H1");
}
if (!services.includes("MOQ starts from 50 units. Exact MOQ can depend on style complexity")) {
  fail("services shell is missing the approved MOQ FAQ");
}
if (!services.includes('type="module"')) fail("services page dropped the quote-form SPA");
const servicesRoot = services.indexOf('<div id="root">');
const servicesArticle = services.indexOf('data-seo-approved="true"');
if (servicesRoot < 0 || servicesArticle < servicesRoot) fail("approved services copy must stay outside #root");

if (!quote.includes("Request a Custom Jewelry Manufacturing Quote")) fail("get-quote is missing the approved headline");
if (!quote.includes("Shipping country / delivery destination")) fail("get-quote is missing the RFQ checklist");
if (!quote.includes("+91 99879 11330")) fail("get-quote is missing the phone number");
if (!quote.includes('type="module"')) fail("get-quote page dropped the quote form SPA");
if (quote.includes("streetAddress")) fail("get-quote invented a street address");

if (!homeTitle.includes("US Brands")) fail("homepage title is not aimed at US brands");

const study = read("case-studies/1.html");
if (!study.includes('content="index, follow"')) fail("case study 1 must stay indexable");
if (!study.includes("Luxury Engagement Ring Collection Launch")) fail("case study 1 title changed");
if (!study.includes("natural diamonds and solid gold settings")) fail("case study 1 lead changed");

const runtime = read("assets/seo-runtime.js");
if (!runtime.includes("MOQ starts from 50 units. Exact MOQ can depend on style complexity")) {
  fail("contact FAQ MOQ replacement is missing");
}
if (!runtime.includes("International shipping time to the US")) fail("contact FAQ timeline replacement is missing");
if (!runtime.includes("NDAs are available for private-label and OEM programs")) fail("NDA replacement is missing");

for (const pillar of pillarPaths) {
  const file = `${pillar.replace(/^\//, "")}.html`;
  const html = read(file);
  if (html.includes('type="module"')) fail(`${pillar} loaded the SPA bundle`);
  if (!html.includes('content="index, follow"')) fail(`${pillar} is not indexable`);
  if (!html.includes("<h1>")) fail(`${pillar} missing h1`);
  if (html.includes("Factual audit") || html.includes("Word count")) fail(`${pillar} published production notes`);
  if (html.includes("streetAddress")) fail(`${pillar} invented a street address`);
  if (!html.includes("SPA router gap")) fail(`${pillar} missing router-gap note`);
}
for (const hub of ["jewelry.html", "stones.html"]) {
  const html = read(hub);
  if (html.includes('type="module"')) fail(`${hub} loaded the SPA bundle`);
  if (!html.includes('content="index, follow"')) fail(`${hub} is not indexable`);
}
if (!notFound.includes('content="noindex"')) fail("404.html must be noindex");
if (notFound.includes("seo-runtime") || notFound.includes("index-BdRfLf-F.js")) {
  fail("404.html should not boot the SPA");
}
if (locs.some((loc) => loc.endsWith("/404") || loc.includes("404.html"))) fail("404 is in the sitemap");

const titles = new Set();
for (const loc of locs) {
  const url = new URL(loc);
  const file = url.pathname === "/" ? "index.html" : `${url.pathname.replace(/^\//, "")}.html`;
  if (!fs.existsSync(path.join(root, file))) fail(`sitemap loc has no file: ${loc}`);
  const html = read(file);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  if (!title) fail(`missing title for ${loc}`);
  if (titles.has(title)) fail(`duplicate title: ${title}`);
  titles.add(title);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== loc) fail(`canonical mismatch for ${loc}: ${canonical}`);
}


// Nov 2026: legacy .html 301s, homepage copy, product development page, related guides.
for (const source of ["/index.html", "/privacy.html", "/case-studies/:id(\\d+).html", "/:path(.*)\\.html"]) {
  const rule = (vercel.redirects || []).find((item) => item.source === source);
  if (!rule || rule.statusCode !== 301) fail(`missing 301 for ${source}`);
}
const homeText = home.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
if (homeText.length < 3000) fail(`homepage crawlable text too short: ${homeText.length}`);
if (!home.includes('"@type":"FAQPage"')) fail("homepage missing FAQPage JSON-LD");
if (!home.includes('href="/blogs/jewelry-product-development"')) fail("homepage missing product development link");
if (!services.includes('href="/blogs/jewelry-product-development"')) fail("services missing product development link");
const dev = read("blogs/jewelry-product-development.html");
for (const needle of ['"@type":"FAQPage"', '"@type":"BreadcrumbList"', '"@type":"Article"', '"@type":"Service"', 'rel="canonical" href="https://theaccessoryconsultant.com/blogs/jewelry-product-development"']) {
  if (!dev.includes(needle)) fail(`product development page missing ${needle}`);
}
for (const pillar of pillarPaths) {
  const html = read(`${pillar.replace(/^\//, "")}.html`);
  if (!html.includes("Related guides")) fail(`${pillar} missing related guides`);
  for (const href of ["/services", "/get-quote", "/case-studies"]) {
    if (!html.includes(`href="${href}"`)) fail(`${pillar} missing link to ${href}`);
  }
}
for (const loc of locs) {
  const url = new URL(loc);
  const file = url.pathname === "/" ? "index.html" : `${url.pathname.replace(/^\//, "")}.html`;
  const html = read(file);
  const t = html.match(/<title>([^<]+)<\/title>/)?.[1] || "";
  const d = html.match(/<meta name="description" content="([^"]+)"/)?.[1] || "";
  const decode = (x) => x.replace(/&amp;/g, "&").replace(/&quot;/g, '"');
  if (["/", "/services", "/blogs"].includes(url.pathname) || url.pathname.startsWith("/blogs/")) {
    if (decode(t).length > 60) fail(`title over 60 chars on ${loc}`);
    if (decode(d).length > 155) fail(`description over 155 chars on ${loc}`);
  }
}

if (vercel.rewrites?.some((rule) => rule.destination === "/index.html" || rule.source === "/(.*)" || rule.source === "/:path*")) {
  fail("vercel.json rewrite would serve unknown URLs as the homepage");
}
const legacyRedirects = {
  "/case-studies/orion-jewels.html": "https://theaccessoryconsultant.com/case-studies",
  "/blog.html": "https://theaccessoryconsultant.com/blogs",
  "/faq.html": "https://theaccessoryconsultant.com/blogs",
  "/faqs.html": "https://theaccessoryconsultant.com/blogs",
  "/testimonials.html": "https://theaccessoryconsultant.com/case-studies",
  "/cad-design-services.html": "https://theaccessoryconsultant.com/blogs/jewelry-cad-manufacturing-for-brand-development",
  "/3d-printing-services.html": "https://theaccessoryconsultant.com/process/design",
  "/jewelry-mold-making-services.html": "https://theaccessoryconsultant.com/process/production",
  "/jewelry-casting-services.html": "https://theaccessoryconsultant.com/process/production",
  "/stones-setting-services.html": "https://theaccessoryconsultant.com/stones",
  "/jewelry-finishing-services.html": "https://theaccessoryconsultant.com/process/production",
  "/jewelry-engraving-services.html": "https://theaccessoryconsultant.com/process/production",
  "/jewelry-plating-services.html": "https://theaccessoryconsultant.com/jewelry/gold-plated",
  "/our-team.html": "https://theaccessoryconsultant.com/about",
  "/privacy-policy.html": "https://theaccessoryconsultant.com/",
  "/jewelry-manufacturer-new-york.html": "https://theaccessoryconsultant.com/custom-jewelry-manufacturer/new-york",
  "/404.html": "https://theaccessoryconsultant.com/",
  "/404": "/",
  "/home": "/",
  "/blog": "/blogs",
  "/faq": "/blogs",
  "/testimonials": "/case-studies",
  "/cad-design-services": "/blogs/jewelry-cad-manufacturing-for-brand-development",
  "/jewelry-casting-services": "/process/production",
  "/jewelry-manufacturer-new-york": "/custom-jewelry-manufacturer/new-york",
  "/blogs/wholesale-jewelry-manufacturer-for-us-retailers": "/services",
  "/case-studies/orion-jewels": "/case-studies",
};
for (const [source, destination] of Object.entries(legacyRedirects)) {
  const rule = (vercel.redirects || []).find((item) => item.source === source);
  if (!rule || rule.statusCode !== 301 || rule.destination !== destination) {
    fail(`missing 301 ${source} -> ${destination}`);
  }
}
const cityDir = path.join(root, "content/seo/locations");
const citySlugs = fs.readdirSync(cityDir).filter((file) => file.endsWith(".md") && file !== "usa.md").map((file) => file.replace(/\.md$/, ""));
const hubHtml = read("custom-jewelry-manufacturer-usa.html");
if (!home.includes("Cities we serve")) fail("homepage missing Cities we serve");
if (!hubHtml.includes("Cities we serve")) fail("hub missing Cities we serve");
for (const slug of citySlugs) {
  const href = `/custom-jewelry-manufacturer/${slug}`;
  if (!locs.includes(`https://theaccessoryconsultant.com${href}`)) fail(`sitemap missing ${href}`);
  if (!home.includes(`href="${href}"`)) fail(`homepage missing ${href}`);
  if (!hubHtml.includes(`href="${href}"`)) fail(`hub missing ${href}`);
}
const bands = read("wholesale-wedding-band-manufacturer.html");
const bandsUrl = "https://theaccessoryconsultant.com/wholesale-wedding-band-manufacturer";
if (!locs.includes(bandsUrl)) fail("sitemap missing wholesale wedding band page");
for (const needle of [
  "<title>Wholesale Wedding Band Manufacturer for US Jewelers</title>",
  `rel="canonical" href="${bandsUrl}"`,
  '"@type":"Service"',
  '"@type":"FAQPage"',
  'href="/custom-ring-manufacturer"',
  'href="/custom-jewelry-manufacturer-usa"',
  'href="/services"',
  'href="/get-quote"',
]) {
  if (!bands.includes(needle)) fail(`wedding band page missing ${needle}`);
}
if (!read("custom-ring-manufacturer.html").includes('href="/wholesale-wedding-band-manufacturer"')) {
  fail("custom ring page missing wedding band link");
}
if (!read("bridal-jewelry-manufacturer.html").includes('href="/wholesale-wedding-band-manufacturer"')) {
  fail("bridal page missing wedding band link");
}
if (!services.includes('href="/wholesale-wedding-band-manufacturer"')) fail("services missing wedding band link");
if (!services.includes('href="/blogs/low-moq-jewelry-manufacturer-for-us-startups"')) fail("services missing low MOQ link");
if (!services.includes('href="/custom-jewelry-manufacturer/new-york"')) fail("services missing New York link");
const lowMoq = read("blogs/low-moq-jewelry-manufacturer-for-us-startups.html");
if (!lowMoq.includes("<title>Low MOQ Jewelry Manufacturer | From 50 Units</title>")) fail("low MOQ title was not sharpened");
if (!lowMoq.includes("<h1>Low MOQ jewelry manufacturer for US startups</h1>")) fail("low MOQ H1 was not sharpened");
if (!lowMoq.includes('"@type":"FAQPage"')) fail("low MOQ page missing FAQPage");
if (!lowMoq.includes("What 50 units per design means")) fail("low MOQ page missing size-run section");
const nyc = read("custom-jewelry-manufacturer/new-york.html");
if (!nyc.includes("<title>Jewelry Manufacturer New York | NYC Brands</title>")) fail("New York title was not sharpened");
if (!nyc.includes("<h1>Jewelry manufacturer for New York and NYC brands</h1>")) fail("New York H1 was not sharpened");
if (!nyc.includes('href="/blogs/low-moq-jewelry-manufacturer-for-us-startups"')) fail("New York page missing low MOQ link");
if (!nyc.includes('href="/wholesale-wedding-band-manufacturer"')) fail("New York page missing wedding band link");
if (!home.includes('href="/blogs/low-moq-jewelry-manufacturer-for-us-startups"')) fail("homepage missing low MOQ link");
if (!home.includes('href="/custom-jewelry-manufacturer/new-york"')) fail("homepage missing New York link");

function contentType(filePath) {
  if (filePath.endsWith(".txt")) return "text/plain; charset=utf-8";
  if (filePath.endsWith(".xml")) return "application/xml; charset=utf-8";
  if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
  if (filePath.endsWith(".js")) return "text/javascript; charset=utf-8";
  return "application/octet-stream";
}

function resolveClean(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relative = decoded.replace(/^\//, "");
  const candidates = [
    relative,
    relative.endsWith(".html") ? "" : `${relative}.html`,
    path.join(relative, "index.html"),
  ].filter(Boolean);
  for (const candidate of candidates) {
    const absolute = path.join(root, candidate);
    if (absolute.startsWith(root) && fs.existsSync(absolute) && fs.statSync(absolute).isFile()) {
      return absolute;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const file = resolveClean(req.url || "/");
  if (!file) {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(read("404.html"));
    return;
  }
  res.writeHead(200, { "Content-Type": contentType(file) });
  res.end(fs.readFileSync(file));
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();

async function get(urlPath) {
  const response = await fetch(`http://127.0.0.1:${port}${urlPath}`);
  const body = await response.text();
  return { status: response.status, type: response.headers.get("content-type") || "", body };
}

const robotsRes = await get("/robots.txt");
if (robotsRes.status !== 200 || !robotsRes.type.includes("text/plain") || robotsRes.body.includes("<html")) {
  fail(`GET /robots.txt failed: ${robotsRes.status} ${robotsRes.type}`);
}
const sitemapRes = await get("/sitemap.xml");
if (sitemapRes.status !== 200 || !sitemapRes.type.includes("xml") || !sitemapRes.body.includes("<urlset")) {
  fail(`GET /sitemap.xml failed: ${sitemapRes.status} ${sitemapRes.type}`);
}
const aboutRes = await get("/about");
if (aboutRes.status !== 200 || !aboutRes.body.includes("<h1")) fail("GET /about did not return the about shell");
const unknown = await get("/this-route-should-not-exist");
if (unknown.status !== 404) fail(`unknown path status ${unknown.status}, expected 404`);
if (unknown.body.includes("Custom Jewelry Manufacturer for Brands That Scale")) {
  fail("unknown path returned the homepage");
}
const asset = await get("/assets/seo-runtime.js");
if (asset.status !== 200 || asset.body.includes("<html")) fail("seo runtime was rewritten to HTML");

server.close();

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}
console.log(`SEO checks passed (${locs.length} sitemap URLs, ${routes.length} router paths).`);
