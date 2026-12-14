// One exact Bitcoin call for next Friday, plus the single flow that should
// drag spot toward it into the weekly options settlement.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const call = {
  asset: "Bitcoin",
  horizon: "next Friday",
  priceUsd: 49_920,
  expiryNotional: "$2.45B",
  maxPainUsd: 51_000,
} as const;

function money(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

function composeLine(): string {
  const opening = `${call.asset} closes ${call.horizon} at ${money(call.priceUsd)}`;
  const reason =
    `the ${call.expiryNotional} options expiry's ${money(call.maxPainUsd)} max pain ` +
    "should pull dealer hedging upward into settlement";
  return `${opening}: ${reason}.`;
}

const line = composeLine();

// The gate is a single UTF-8 line of 1-160 characters; guard both the
// length and the one-line shape here so a bad edit fails loudly, locally.
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry line must be one trimmed line");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${line}\n`, "utf8");
} catch {
  writeFileSync("entry.txt", `${line}\n`, "utf8");
}

console.log(line);
