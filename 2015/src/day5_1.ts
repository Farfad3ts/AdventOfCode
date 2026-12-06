import * as fs from "fs"

const input : string[] = fs.readFileSync("input/day5.txt", "utf-8").split("\r\n");
const vowels : string = "aeiou";
const forbiddenStrings : string[] = ["ab", "cd", "pq", "xy"];

let result : number = 0;
for (const line of input) {
    let vowelCount : number = 0;
    let hasDoubleLetter : boolean = false;
    for (let i = 0; i < line.length; i++) {
        if (vowels.includes(line[i])) {
            vowelCount++;
        }
        if (line[i] === line[i + 1]) {
            hasDoubleLetter = true;
        }
    }
    let hasForbidden : boolean = forbiddenStrings.some(s => line.includes(s));
    if (vowelCount >= 3 && hasDoubleLetter && !hasForbidden) {
        result++;
    }
}

console.log(result);