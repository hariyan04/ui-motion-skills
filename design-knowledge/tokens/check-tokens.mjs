#!/usr/bin/env node
// Checks that motion-tokens.css, motion-tokens.json, animation-guidelines.md
// and the motion-design skill all state the same motion tokens.
// Usage (Node 18+), from anywhere:  node design-knowledge/tokens/check-tokens.mjs
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(here, p), "utf8");
const css = read("motion-tokens.css");
const json = JSON.parse(read("motion-tokens.json"));
const md = read("../animation-guidelines.md");
const skillPath = join(here, "../../skills/motion-design/SKILL.md");

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const cssDefault = css.split("@media")[0];
const cssReduced = (css.match(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*:root\s*\{([^}]*)\}/) || [])[1] || "";
const cssAttr = (css.match(/:root\[data-reduce-motion\]\s*\{([^}]*)\}/) || [])[1] || "";
const cssVar = (block, name) => (block.match(new RegExp(`--${esc(name)}:\\s*([^;]+);`)) || [])[1]?.trim() ?? null;
const easeValue = (v) => (Array.isArray(v) ? `cubic-bezier(${v.join(", ")})` : v);

let failures = 0, passes = 0;
const report = (ok, msg) => { ok ? passes++ : failures++; console.log(`${ok ? "ok  " : "FAIL"}  ${msg}`); };

for (const [key, t] of Object.entries(json.duration)) {
  const name = `dur-${key}`, v = t.$value, r = t.reduced;
  report(cssVar(cssDefault, name) === v, `${name} default css=${cssVar(cssDefault, name)} json=${v}`);
  report(new RegExp("`--" + esc(name) + "`[^\\n]*\\|\\s*" + esc(v) + "\\s*\\|").test(md), `${name} value ${v} appears in animation-guidelines.md`);
  report((cssVar(cssReduced, name) ?? v) === r, `${name} reduced (media) css=${cssVar(cssReduced, name) ?? v} json=${r}`);
  report((cssVar(cssAttr, name) ?? v) === r, `${name} reduced (attribute) css=${cssVar(cssAttr, name) ?? v} json=${r}`);
}
for (const [key, t] of Object.entries(json.easing)) {
  const name = `ease-${key}`, v = easeValue(t.$value);
  report(cssVar(cssDefault, name) === v, `${name} css=${cssVar(cssDefault, name)} json=${v}`);
  report(md.includes(v), `${name} value '${v}' appears in animation-guidelines.md`);
}
for (const key of ["micro", "short", "medium", "long", "xl"]) {
  const r = json.duration[key].reduced;
  report(new RegExp("`--dur-" + key + "`\\s*\\|\\s*\\d+ms\\s*\\|\\s*" + esc(r)).test(md), `dur-${key} reduced ${r} in the section 11 table`);
}
report(cssVar(cssDefault, "motion-distance") === json.distance.motion.$value, "motion-distance default");
report(cssVar(cssReduced, "motion-distance") === json.distance.motion.reduced, "motion-distance reduced");
report(cssVar(cssDefault, "stagger-small") === json.stagger.small.$value, "stagger-small");
report(cssVar(cssDefault, "stagger-large") === json.stagger.large.$value, "stagger-large");
report(/\*\*30ms\*\*/.test(md) && /\*\*60ms\*\*/.test(md) && /\*\*≤ 300ms\*\*/.test(md), "stagger values in section 3 of the markdown");

if (existsSync(skillPath)) {
  const skill = readFileSync(skillPath, "utf8");
  for (const [key, t] of Object.entries(json.duration)) {
    const name = `dur-${key}`;
    report(new RegExp("`--" + esc(name) + "`\\s*\\|\\s*" + esc(t.$value) + "\\s*\\|\\s*" + esc(t.reduced) + "\\s*\\|").test(skill), `${name} ${t.$value} / reduced ${t.reduced} in motion-design SKILL.md`);
  }
  for (const [key, t] of Object.entries(json.easing)) {
    report(new RegExp("`--ease-" + esc(key) + "`\\s*\\|\\s*" + esc(easeValue(t.$value)) + "\\s*\\|\\s*`" + esc(t.gsap) + "`").test(skill), `ease-${key} value and GSAP name in motion-design SKILL.md`);
  }
  const d = json.distance.motion;
  report(new RegExp("`--motion-distance`\\s*\\|\\s*" + esc(d.$value) + "\\s*\\|\\s*" + esc(d.reduced)).test(skill), "motion-distance in motion-design SKILL.md");
} else {
  console.log("skip  skills/motion-design/SKILL.md not found next to design-knowledge/");
}

console.log(`\n${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
