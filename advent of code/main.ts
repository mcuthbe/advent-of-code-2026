import { memoise, permutator } from "./helpers.ts";

import { readFileSync } from "node:fs";

const filePath = "./input.txt";

let instructions: string[] = readFileSync(filePath, "utf8").trimEnd().split("");

const order = "roygbv";
let distance = 0;
var current = "r";

let done = false;
while (instructions.length) {
  const sortedInstructions = instructions.toSorted((a, b) => {
    const aDelta = order.indexOf(a) - order.indexOf(current);
    const bDelta = order.indexOf(b) - order.indexOf(current);
    let aMove = aDelta <= 0 ? aDelta + 6 : aDelta;
    let bMove = bDelta <= 0 ? bDelta + 6 : bDelta;
    return bMove - aMove;
  });
  const delta = order.indexOf(sortedInstructions[0]) - order.indexOf(current);
  const move = delta <= 0 ? delta + 6 : delta;
  distance += move;
  current = sortedInstructions[0];
  instructions = sortedInstructions.slice(1);
}

console.log(distance);
