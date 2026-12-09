// ETH Tomorrow: Sharpest Price Call Wins
// Writes one sharp ETH call for the next trading day (10 Dec 2026) to /output/entry.txt.
// Live ETH anchor at build time: $1,430.76 (CoinGecko, 9 Dec 2026, 07:08 WIB).
// Call: DOWN. Catalyst: spot ETH ETF outflows, third straight day.
// Invalidation: $1,480 — above the live price, so a print above it proves the call wrong.
// Stdlib only, no network at run time.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "ETH falls on 10 December as spot ETH ETF net outflows stretch to a third straight day. The call is wrong if ETH trades above $1,480.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
void fileURLToPath;
