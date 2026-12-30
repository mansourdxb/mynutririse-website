// Compares a GoDaddy zone-file export for mynutririse.com against the records
// verified in docs/cloudflare-migration.md, and (with --live) against GoDaddy's
// authoritative servers (over TCP: some networks intercept UDP port 53, and an
// intercepted answer looks valid). ZONE_NS=<server> picks another server, e.g.
// anton.ns.cloudflare.com. Read-only: it changes nothing anywhere.
//
//   node scripts/cloudflare/verify-zone.mjs <zone-file> [--live]
//
// Exit code 0 only when every expected record is present with the exact value
// and there is nothing unexplained. Any extra record stops the migration until
// its purpose is known (the script cannot decide that).

import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const ZONE = "mynutririse.com";

// type, name, value, priority, Cloudflare proxy, purpose
const EXPECTED = [
  ["A", "@", "216.198.79.1", null, "DNS only → Proxied at switch", "Apex (Vercel; becomes 308 to www)"],
  ["CNAME", "www", "d06420e3dc9be2c7.vercel-dns-017.com", null, "DNS only → Proxied at switch", "Website"],
  ["CNAME", "admin", "f144097c2189ccc8.vercel-dns-017.com", null, "DNS only, always", "Admin portal (Vercel)"],
  ["CNAME", "auth", "nutrilife-ai-495b8.web.app", null, "DNS only, always", "Firebase Auth domain"],
  ["CNAME", "link", "nutrilife-ai-495b8.web.app", null, "DNS only, always", "Firebase Hosting shared links"],
  ["MX", "@", "mx.zoho.com", 10, "n/a", "Zoho Mail"],
  ["MX", "@", "mx2.zoho.com", 20, "n/a", "Zoho Mail"],
  ["MX", "@", "mx3.zoho.com", 50, "n/a", "Zoho Mail"],
  ["TXT", "@", "v=spf1 include:zoho.com include:_spf.firebasemail.com ~all", null, "n/a", "SPF"],
  ["TXT", "zmail._domainkey", "v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCGKC/l5yEHne/f8dwH1cOU11HMxqEs9fjgaEF46DWHERftM0SA462ZA4LJO/aaZDHVKoKnHVGtpfFEIcqClvNt4D2UMcUU0v0QNWiiI7u7LSpgMJcBi3nTYy6BSbqF0cpX8oOPN5BadeF4DMEX/S3xBn/1T6ZwI22fWFBMJkWBWQIDAQAB", null, "n/a", "Zoho DKIM"],
  ["CNAME", "firebase1._domainkey", "mail-mynutririse-com.dkim1._domainkey.firebasemail.com", null, "DNS only, always", "Firebase email DKIM"],
  ["CNAME", "firebase2._domainkey", "mail-mynutririse-com.dkim2._domainkey.firebasemail.com", null, "DNS only, always", "Firebase email DKIM"],
  ["TXT", "_dmarc", "v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;", null, "n/a", "DMARC"],
  ["TXT", "@", "google-site-verification=wG64E4oZQVQmRMw73dXHnMedu06j5yTg6WqsYVbGK9A", null, "n/a", "Search Console"],
  ["TXT", "@", "firebase=nutrilife-ai-495b8", null, "n/a", "Firebase verification"],
  ["TXT", "@", "zoho-verification=zb78112143.zmverify.zoho.com", null, "n/a", "Zoho verification"],
  ["CNAME", "_domainconnect", "_domainconnect.gd.domaincontrol.com", null, "DNS only (optional)", "GoDaddy Domain Connect"],
];
// Verified absent; any CAA in the export is a discrepancy to explain.
const EXPECTED_ABSENT = ["CAA", "AAAA", "HTTPS", "SVCB", "DS"];
// Replaced by Cloudflare's own; reported separately, never imported.
const INFRA = new Set(["SOA", "NS"]);

const TYPES = new Set(["A", "AAAA", "CNAME", "MX", "TXT", "SRV", "CAA", "NS", "SOA", "PTR", "SPF", "HTTPS", "SVCB", "DS", "TLSA", "ALIAS"]);

/** Minimal RFC 1035 master-file parser: $ORIGIN/$TTL, comments, ( … ), quoted TXT chunks. */
export function parseZone(text) {
  let origin = `${ZONE}.`;
  let lastName = "@";
  const records = [];
  // Join parenthesised continuation lines, drop comments outside quotes.
  const lines = [];
  let buf = "";
  let depth = 0;
  for (const raw of text.split(/\r?\n/)) {
    let line = "";
    let inQ = false;
    for (let i = 0; i < raw.length; i++) {
      const c = raw[i];
      if (c === '"' && raw[i - 1] !== "\\") inQ = !inQ;
      if (c === ";" && !inQ) break;
      if (!inQ && c === "(") { depth++; line += " "; continue; }
      if (!inQ && c === ")") { depth--; line += " "; continue; }
      line += c;
    }
    buf += (buf ? " " : "") + line;
    if (depth === 0) { lines.push({ text: buf, indented: /^\s/.test(buf) }); buf = ""; }
  }
  for (const { text: l, indented } of lines) {
    if (!l.trim()) continue;
    const tokens = l.match(/"(?:[^"\\]|\\.)*"|\S+/g);
    if (tokens[0] === "$ORIGIN") { origin = tokens[1].endsWith(".") ? tokens[1] : `${tokens[1]}.${origin}`; continue; }
    if (tokens[0].startsWith("$")) continue;
    let i = 0;
    let name;
    if (indented) name = lastName;
    else { name = tokens[i++]; lastName = name; }
    let ttl = null;
    while (i < tokens.length && !TYPES.has(tokens[i].toUpperCase())) {
      if (/^\d+$/.test(tokens[i])) ttl = Number(tokens[i]);
      i++; // class (IN) or TTL
    }
    const type = (tokens[i++] ?? "").toUpperCase();
    const rdata = tokens.slice(i);
    records.push({ name: normName(name, origin), ttl, type, rdata, line: l.trim() });
  }
  return records;
}

function normName(name, origin) {
  if (name === "@") return "@";
  const fq = name.endsWith(".") ? name : `${name}.${origin}`;
  const apex = `${ZONE}.`;
  if (fq.toLowerCase() === apex) return "@";
  return fq.toLowerCase().endsWith(`.${apex}`) ? fq.slice(0, -(apex.length + 1)).toLowerCase() : fq.toLowerCase();
}
const host = (v) => v.replace(/\.$/, "").toLowerCase();
const txt = (rdata) => rdata.map((t) => (t.startsWith('"') ? t.slice(1, -1).replace(/\\"/g, '"') : t)).join("");

function value(r) {
  if (r.type === "MX") return { prio: Number(r.rdata[0]), value: host(r.rdata[1] ?? "") };
  if (r.type === "TXT" || r.type === "SPF") return { prio: null, value: txt(r.rdata) };
  if (["CNAME", "NS", "ALIAS"].includes(r.type)) return { prio: null, value: host(r.rdata[0] ?? "") };
  return { prio: null, value: r.rdata.join(" ") };
}

function live(name, type) {
  const fq = name === "@" ? ZONE : `${name}.${ZONE}`;
  try {
    return execFileSync("dig", ["+tcp", "+norec", "+short", `@${process.env.ZONE_NS ?? "ns01.domaincontrol.com"}`, fq, type], { encoding: "utf8" })
      .trim().split("\n").filter(Boolean)
      .map((l) => (type === "MX" ? `${l.split(" ")[0]} ${host(l.split(" ")[1])}` : type === "TXT" ? l.match(/"((?:[^"\\]|\\.)*)"/g).map((q) => q.slice(1, -1)).join("") : host(l)));
  } catch { return ["<query failed>"]; }
}

function main() {
  const [file, flag] = process.argv.slice(2);
  if (!file) { console.error("usage: node scripts/cloudflare/verify-zone.mjs <zone-file> [--live]"); process.exit(2); }
  const records = parseZone(readFileSync(file, "utf8"));
  const infra = records.filter((r) => INFRA.has(r.type));
  const svc = records.filter((r) => !INFRA.has(r.type));
  const problems = [];

  console.log(`Parsed ${records.length} records: ${infra.length} SOA/NS (not imported), ${svc.length} service records.\n`);
  console.log("SOA / NS (replaced by Cloudflare's own):");
  for (const r of infra) console.log(`  ${r.type.padEnd(5)} ${r.name.padEnd(8)} ${r.rdata.join(" ")}`);

  // Duplicates
  const seen = new Map();
  for (const r of svc) {
    const v = value(r);
    const k = `${r.type}|${r.name}|${v.prio ?? ""}|${v.value}`;
    if (seen.has(k)) problems.push(`DUPLICATE ${r.type} ${r.name} ${v.value}`);
    seen.set(k, r);
  }
  // CNAME conflicts: a CNAME name may hold no other record.
  for (const r of svc.filter((x) => x.type === "CNAME")) {
    const others = svc.filter((x) => x.name === r.name && x !== r);
    if (others.length) problems.push(`CONFLICT ${r.name}: CNAME alongside ${others.map((o) => o.type).join(", ")}`);
  }

  console.log("\nExpected records:");
  const used = new Set();
  for (const [type, name, val, prio, proxy, purpose] of EXPECTED) {
    const want = type === "TXT" ? val : host(val);
    const hit = svc.find((r) => !used.has(r) && r.type === type && r.name === name && value(r).value === want && (prio == null || value(r).prio === prio));
    let status;
    if (hit) { used.add(hit); status = "MATCH"; }
    else {
      // Same-name records that are not an exact match for some OTHER expected entry.
      const exactOther = (r) => EXPECTED.some((e) => e[0] === type && e[1] === name && e[2] !== val && (type === "TXT" ? e[2] : host(e[2])) === value(r).value && (e[3] == null || e[3] === value(r).prio));
      const near = svc.filter((r) => r.type === type && r.name === name && !used.has(r) && !exactOther(r));
      status = near.length ? `VALUE DIFFERS: export has ${near.map((r) => JSON.stringify(value(r))).join(" / ")}` : "MISSING from export";
      problems.push(`${status} — ${type} ${name}`);
    }
    let liveNote = "";
    if (flag === "--live") {
      const got = live(name, type);
      const want2 = type === "MX" ? `${prio} ${want}` : want;
      liveNote = got.includes(want2) ? " | live: same" : ` | live: ${JSON.stringify(got)}`;
      if (!got.includes(want2)) problems.push(`LIVE DIFFERS — ${type} ${name}`);
    }
    console.log(`  ${status.startsWith("MATCH") ? "✓" : "✗"} ${type.padEnd(5)} ${name.padEnd(22)} ${prio != null ? `prio ${prio} ` : ""}${want.length > 60 ? want.slice(0, 57) + "…" : want} [${proxy}] ${purpose} — ${status}${liveNote}`);
  }

  const unexplained = svc.filter((r) => !used.has(r));
  if (unexplained.length) {
    console.log("\nNOT IN THE VERIFIED LIST — each needs an explanation before migrating:");
    for (const r of unexplained) {
      const absentType = EXPECTED_ABSENT.includes(r.type) ? " (type verified absent live — export may be stale or record is new)" : "";
      console.log(`  ? ${r.type.padEnd(5)} ${r.name.padEnd(22)} ${r.rdata.join(" ")}${absentType}`);
      problems.push(`UNEXPLAINED ${r.type} ${r.name}`);
    }
  }

  console.log(`\n${problems.length ? `NO-GO: ${problems.length} issue(s)` : "GO: export matches the verified records exactly"}`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(problems.length ? 1 : 0);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
