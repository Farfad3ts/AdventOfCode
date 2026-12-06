import * as fs from "fs"

const input : string[] = fs.readFileSync("input/day5.txt", "utf-8").split("\r\n");

let result : number = 0;
for (const line of input) {
    let hasRepeatedPair : boolean = false;
    let hasLetterBetween : boolean = false;
    for (let i : number = 0; i < line.length; i++) {
        if (line.indexOf(line.slice(i, i + 2), i + 2) !== -1) {
            hasRepeatedPair = true;
        }
        if (line[i] === line[i + 2]) {
            hasLetterBetween = true;
        }
    }
    if (hasRepeatedPair && hasLetterBetween) {
        result++;
    }
}

console.log(result);