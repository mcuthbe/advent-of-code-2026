import { memoise, permutator } from "./helpers.ts";

import { readFileSync } from "node:fs";

const filePath = "./input.txt";

const lines: string[] = readFileSync(filePath, "utf8").trimEnd().split(/\r?\n/);

let squares = 0;
for (let h = 0; h < lines.length; h++) {
  const line = lines[h];
  const positions = line.split("");
  for (let i = 0; i < positions.length - 1; i++) {
    const start = positions[i];
    if (start === "#") {
      for (let j = i + 1; j < positions.length; j++) {
        const second = positions[j];
        if (second === "#") {
          const distance = j - i;
          const third = lines[h + distance]?.split("")[i];
          const fourth = lines[h + distance]?.split("")[i + distance];
          if (third === "#" && fourth === "#") {
            squares++;
          }
        }
      }
    }
  }
}
console.log(squares);
