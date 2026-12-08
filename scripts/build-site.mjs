import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { marked } from "marked";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const site = join(root, "site");
const assets = join(site, "assets");
const research = join(site, "research");

async function renderMarkdown(markdown) {
  const headingCounts = new Map();
  const html = await marked.parse(markdown);
  return html.replace(/<h([1-6])>(.*?)<\/h\1>/gs, (heading, level, content) => {
    const text = content
      .replace(/<[^>]*>/g, "")
      .replace(/&amp;/g, "and")
      .replace(/&quot;/g, "")
      .replace(/&#39;|&apos;/g, "")
      .toLowerCase();
    const baseId = text
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const count = headingCounts.get(baseId) ?? 0;
    headingCounts.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;
    return `<h${level} id="${id}">${content}</h${level}>`;
  });
}

await mkdir(assets, { recursive: true });
await mkdir(research, { recursive: true });

for (const file of [
  "index.html",
  "projects.html",
  "build.html",
  "styles.css",
  "resume.html",
  "revisions.html",
  "PROJECT_PLAN.md",
  "CHANGELOG.md",
]) {
  await copyFile(join(root, file), join(site, file));
}

for (const filename of ["role-paths.svg", "evidence-map.svg"]) {
  await copyFile(join(root, "assets", filename), join(assets, filename));
}
await copyFile(
  join(root, "src", "resume-print.js"),
  join(assets, "resume-print.js"),
);

await build({
  entryPoints: [join(root, "src", "project-filter.jsx")],
  bundle: true,
  minify: true,
  format: "esm",
  outfile: join(assets, "project-filter.js"),
  jsx: "automatic",
});

for (const filename of [
  "product-manager.md",
  "ai-solutions-engineer.md",
  "tshirt-project.md",
  "morrow-beauty-studio.md",
]) {
  await copyFile(
    join(root, "research", filename),
    join(research, filename),
  );
  const markdown = await readFile(join(root, "research", filename), "utf8");
  const title = markdown.match(/^#\s+(.+)$/m)?.[1] ?? "Career research";
  const rendered = (await renderMarkdown(markdown)).replace(
    /href="((?!https?:\/\/|mailto:|#)[^"]+)\.md"/g,
    'href="$1.html"',
  );
  const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${title} — source-backed research notes from Career Fieldnotes.">
  <title>${title} | Career Fieldnotes</title>
  <link rel="stylesheet" href="../styles.css">
</head>
<body class="research-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="wordmark" href="../index.html" aria-label="Career Fieldnotes home">
      <span class="wordmark-mark" aria-hidden="true">CF</span>
      <span>Career Fieldnotes</span>
    </a>
    <nav aria-label="Main navigation">
      <a href="../index.html#roles">Role research</a>
      <a href="../index.html#portfolio">Portfolio case</a>
      <a href="../resume.html">Résumé</a>
      <a href="../revisions.html">Revisions &amp; plan</a>
    </nav>
  </header>
  <main id="main" class="research-page-main">
    <article class="research-article">
      <p class="eyebrow">Career Fieldnotes / source-backed research</p>
      <div class="research-article-content">
        ${rendered}
      </div>
      <div class="research-page-actions">
        <a class="button button-dark" href="${filename}">Read the original Markdown source</a>
        <a class="text-link" href="../index.html">Back to the portfolio homepage</a>
      </div>
    </article>
  </main>
  <footer class="site-footer">
    <a class="wordmark footer-mark" href="../index.html"><span class="wordmark-mark" aria-hidden="true">CF</span><span>Career Fieldnotes</span></a>
    <p>Source-backed career and project research</p>
    <a href="../revisions.html">Revisions &amp; project plan</a>
  </footer>
</body>
</html>
`;
  await writeFile(join(research, filename.replace(/\.md$/, ".html")), page);
}

const planMarkdown = await readFile(join(root, "PROJECT_PLAN.md"), "utf8");
const planTitle = planMarkdown.match(/^#\s+(.+)$/m)?.[1] ?? "Project plan";
const planHtml = (await renderMarkdown(planMarkdown)).replace(
  /href="((?!https?:\/\/|mailto:|#)[^"]+)\.md"/g,
  'href="$1.html"',
);
await writeFile(
  join(site, "plan.html"),
  `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Readable, styled project plan for the Research Careers portfolio.">
  <title>${planTitle} | Career Fieldnotes</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body class="research-page plan-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="wordmark" href="index.html" aria-label="Career Fieldnotes home">
      <span class="wordmark-mark" aria-hidden="true">CF</span>
      <span>Career Fieldnotes</span>
    </a>
    <nav aria-label="Main navigation">
      <a href="index.html#roles">Role research</a>
      <a href="index.html#morrow-contributions">My contributions</a>
      <a href="resume.html">Résumé</a>
      <a href="revisions.html">Revisions</a>
    </nav>
  </header>
  <main id="main" class="research-page-main">
    <article class="research-article plan-article">
      <p class="eyebrow">Career Fieldnotes / project plan</p>
      <div class="research-article-content">
        ${planHtml}
      </div>
      <div class="research-page-actions">
        <a class="button button-dark" href="PROJECT_PLAN.md">Read the original Markdown source</a>
        <a class="text-link" href="revisions.html">Back to revisions and feedback</a>
      </div>
    </article>
  </main>
  <footer class="site-footer">
    <a class="wordmark footer-mark" href="index.html"><span class="wordmark-mark" aria-hidden="true">CF</span><span>Career Fieldnotes</span></a>
    <p>Source-backed career and project plan</p>
    <a href="revisions.html">Revisions &amp; project plan</a>
  </footer>
</body>
</html>
`,
);
