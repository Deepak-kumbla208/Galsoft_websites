// Makes the team's test copy of the Galsoft website (used by .github/workflows/github-pages.yml).
//   node .github/test-links/galsoft-main.mjs <output folder>
// The files in "Galsoft main" are not changed. In the copy: no Google Analytics, so the team's visits are not counted as
// visitors; kept out of search results; the forms say "not sent", because GitHub Pages cannot run PHP; and links to "/"
// stay inside the test folder.
import { cpSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const source = "Galsoft main";
const target = process.argv[2];
if (!target) throw new Error("Give the output folder.");

const LIVE_ONLY = /^(\.htaccess|README\.md|CHANGELOG\.md|CLAUDE\.md|robots\.txt|sitemap\.xml|llms\.txt|google[0-9a-f]+\.html)$|\.php$|_tmp\d+$/;
cpSync(source, target, { recursive: true, filter: (file) => !LIVE_ONLY.test(basename(file)) });

const ANALYTICS = /\s*<!-- Google tag[^>]*-->\s*<script[^>]*googletagmanager[^>]*><\/script>\s*<script>[\s\S]*?<\/script>/;
const FORMS = `<script>
document.addEventListener("submit", function (event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  var form = event.target, note = form.querySelector(".test-link-note") || document.createElement("p");
  note.className = "test-link-note";
  note.setAttribute("role", "status");
  note.style.cssText = "margin:16px 0 0;font-weight:600;text-align:center;color:#b5321d";
  note.textContent = "Test site, message not sent. The form sends messages on the live website only.";
  form.append(note);
}, true);
</script>
`;

const pages = readdirSync(target).filter((name) => name.endsWith(".html"));
for (const name of pages) {
  const file = join(target, name);
  const page = readFileSync(file, "utf8")
    .replace(ANALYTICS, "")
    .replace(/\s*<meta name="robots"[^>]*>/gi, "")
    .replace("<head>", '<head>\n  <meta name="robots" content="noindex, nofollow" />')
    .replaceAll('href="/"', 'href="./"')
    .replace("</body>", FORMS + "</body>");
  // Stop here, rather than publish a page that was only partly prepared.
  for (const [ok, problem] of [
    [!page.includes("googletagmanager") && !page.includes("gtag("), "still has Google Analytics"],
    [page.includes('content="noindex, nofollow"'), "has no noindex"],
    [page.includes("test-link-note"), "has no form note"],
    [!/(href|src|action)="\/[^/]/.test(page), "links outside the test folder"],
  ])
    if (!ok) throw new Error(`${name} ${problem}.`);
  writeFileSync(file, page);
}
console.log(`${pages.length} pages prepared in ${target}`);
