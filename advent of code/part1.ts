import { memoise, permutator } from "./helpers.ts";

import { readFileSync } from "node:fs";

const filePath = "./input.txt";

const instructions: string[] = readFileSync(filePath, "utf8")
  .trimEnd()
  .split("");

const order = "roygbv";
let distance = 0;
let current = "r";
for (const instruction of instructions) {
  var move = order.indexOf(instruction) - order.indexOf(current);
  if (move <= 0) {
    move += 6;
  }
  console.log(move);
  current = instruction;
  distance += move;
}
console.log(distance);
