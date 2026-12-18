// Turns a Newman JSON report into a Markdown table for the GitHub job summary.
const fs = require("fs");
const file = process.argv[2];
if (!file || !fs.existsSync(file)) {
  console.log("### Newman\n\nNo report found: the run did not start.");
  process.exit(0);
}
const run = JSON.parse(fs.readFileSync(file, "utf8")).run;
const s = run.stats;
const row = (name, st) => `| ${name} | ${st.total} | ${st.total - st.failed} | ${st.failed} |`;
const out = [
  "### Petstore API regression",
  "",
  "| | total | passed | failed |",
  "|---|---:|---:|---:|",
  row("requests", s.requests),
  row("assertions", s.assertions),
  "",
];
if (run.failures.length) {
  out.push("#### Failed assertions", "", "| request | assertion | message |", "|---|---|---|");
  for (const f of run.failures) {
    const msg = String(f.error.message).replace(/\|/g, "\\|").replace(/\n/g, " ");
    out.push(`| ${f.source.name} | ${f.error.test || f.error.name} | ${msg} |`);
  }
} else {
  out.push("All assertions passed.");
}
console.log(out.join("\n"));
