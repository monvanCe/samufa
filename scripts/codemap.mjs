import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const walk = (d) =>
  readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    if (statSync(p).isDirectory()) return walk(p);
    return p.endsWith(".ts") && !p.endsWith(".test.ts") ? [p] : [];
  });
let out = "# CODEMAP (otomatik üretilir: npm run codemap)\n";
for (const f of walk("src").sort()) {
  const re = /export (?:async )?(?:const|function|class|type|interface) (\w+)/g;
  const names = [...readFileSync(f, "utf8").matchAll(re)].map((m) => m[1]);
  out += `\n- \`${f}\`${names.length ? `: ${names.join(", ")}` : ""}`;
}
writeFileSync("docs/CODEMAP.md", out + "\n");
