import * as fs from "fs"

const input : string = fs.readFileSync('input/day3.txt', 'utf8');
const visited : Set<string> = new Set<string>();
let x : number = 0, y : number = 0;

for (let i : number = 0; i < input.length; i++) {
    switch (input[i]) {
        case '^':
            x++;
            break;
        case 'v':
            x--;
            break;
        case '>':
            y++;
            break;
        case '<':
            y--;
            break;
    }
    visited.add(`${x};${y}`);
}

console.log(visited.size)