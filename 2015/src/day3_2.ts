import * as fs from "fs"

const input: string = fs.readFileSync('input/day3.txt', 'utf8');

let [y, x] = [
    [0, 0],
    [0, 0],
];
const toDir: Record<string, [number, number]> = {
    '^': [-1, 0],
    'v': [1, 0],
    '<': [0, -1],
    '>': [0, 1],
};
const houses : Set<string> = new Set(['0,0']);
for (let i = 0; i < input.length; i++) {
    const char : string = input[i];
    const [dy, dx] : [number, number] = toDir[char];
    y[i % 2] += dy;
    x[i % 2] += dx;
    houses.add([x[i % 2], y[i % 2]].join());
}
console.log(houses.size)