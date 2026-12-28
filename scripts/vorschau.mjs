/**
 * Vorschau auf GitHub Pages.
 *   npm run vorschau:bauen   erzeugt vorschau/ (mit den aktuellen Inhalten aus Strapi)
 *   npm run vorschau         baut und lädt vorschau/ in den Branch gh-pages hoch
 *
 * GitHub Pages liegt unter /<repo>/ statt /. Deshalb werden hier alle internen Adressen angepasst.
 * Außerdem bekommt jede Seite „noindex“, damit die Vorschau nicht bei Google landet.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const out = "vorschau";
const git = (args, cwd = ".") => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();

const remote = git(["remote", "get-url", "origin"]);
const [, owner, repo] = remote.match(/github\.com[/:]([^/]+)\/(.+?)(?:\.git)?$/) ?? [];
if (!repo) throw new Error(`Kein GitHub-Repo als origin eingetragen: ${remote}`);
const base = `/${repo}`;

execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build", "--outDir", out], { stdio: "inherit" });

for (const f of fs.readdirSync(out, { recursive: true, encoding: "utf8" })) {
  if (!/\.(html|css|js)$/.test(f)) continue;
  const file = path.join(out, f);
  let s = fs.readFileSync(file, "utf8");
  if (f.endsWith(".html")) {
    s = s
      .replace(/\b(href|src)="\/(?!\/)/g, `$1="${base}/`)
      .replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`)}"`)
      .replace(/<head>/, '<head><meta name="robots" content="noindex, nofollow">');
  }
  s = s.replace(/url\((["']?)\/(?!\/)/g, `url($1${base}/`).replace(/(["'])\/_astro\//g, `$1${base}/_astro/`);
  fs.writeFileSync(file, s);
}
fs.writeFileSync(path.join(out, ".nojekyll"), "");
fs.rmSync(path.join(out, ".htaccess"), { force: true });

const url = `https://${owner.toLowerCase()}.github.io${base}/`;
if (process.argv.includes("--hochladen")) {
  const wer = ["-c", `user.name=${git(["config", "user.name"])}`, "-c", `user.email=${git(["config", "user.email"])}`];
  fs.rmSync(path.join(out, ".git"), { recursive: true, force: true });
  git(["init", "-q", "-b", "gh-pages"], out);
  git(["add", "-A"], out);
  git([...wer, "commit", "-q", "-m", "Vorschau"], out);
  // Der Branch enthält nur die fertige Vorschau und wird jedes Mal ersetzt.
  execFileSync("git", ["push", "--force", remote, "gh-pages"], { cwd: out, stdio: "inherit" });
  fs.rmSync(path.join(out, ".git"), { recursive: true, force: true });
  console.log(`\nHochgeladen. In ein bis zwei Minuten sichtbar: ${url}`);
} else console.log(`\nFertig in ${out}/ für ${url}`);
