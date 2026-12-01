import { memoise, permutator } from "./helpers.ts";

import { readFileSync } from "node:fs";

const filePath = "./input.txt";

const lines: string[] = readFileSync(filePath, "utf8").trimEnd().split(/\r?\n/);

console.log(lines.length);
// Define the path to the text file

const seen: { [value: string]: number } = {};

for (const line of lines) {
  if (seen[line]) {
    seen[line]++;
  } else {
    seen[line] = 1;
  }
}

var sorted = Object.entries(seen).toSorted((a, b) => a[1] - b[1]);

const result = +sorted[0][0] * +sorted[1][0] * +sorted[2][0];

console.log(sorted);
console.log(result);
