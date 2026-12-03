import { memoise, permutator } from "./helpers.ts";

import { readFileSync } from "node:fs";

const filePath = "./input.txt";

let instructions: string[] = readFileSync(filePath, "utf8").trimEnd().split(let squares: Coord[][] = [];
type Coord = { x: number; y: number };

const pythag = (a: number, b: number) => {
  return Math.sqrt(a * a + b * b);
};

const getDistance = (a: Coord, b: Coord) => {
  const distance = Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
  return distance;
};
const height = lines.length;
const width = lines[0].length;

const exists = (position: Coord) => {
  return lines[position.y]?.split("")[position.x] === "#";
};

for (let i = 0; i < lines.length; i++) {
  const positions = lines[i].split("");
  for (let j = 0; j < positions.length; j++) {
    if (positions[j] === "#") {
      const first: Coord = { x: j, y: i };
      for (let k = i; k < lines.length; k++) {
        for (let l = 0; l < positions.length; l++) {
          const second = { x: l, y: k };
          if (exists(second)) {
            const xDelta = second.x - first.x;
            const yDelta = second.y - first.y;
            const third = { x: first.x - yDelta, y: first.y + xDelta };
            if (exists(third) && (xDelta > 0 || yDelta > 0)) {
              const fourth = { x: second.x - yDelta, y: second.y + xDelta };
              if (exists(fourth)) {
                squares.push(
                  [first, second, third, fourth].toSorted((a, b) => {
                    if (b.y > a.y) {
                      return -1;
                    } else if (b.y < a.y) {
                      return 1;
                    } else if (b.x > a.x) {
                      return -1;
                    } else if (b.x < a.x) {
                      return 1;
                    }
                    return 0;
                  }),
                );
              }
            }
          }
        }
      }
    }
  }
}
console.log(
  [...new Set(squares.map((square) => JSON.stringify(square)))].length,
);
