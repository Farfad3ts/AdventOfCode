import * as fs from "fs"

const input : number[][] = fs.readFileSync("input/day2.txt", "utf8").split("\r\n").map(v => v.split("x").map(x => Number(x)))

let result = 0
for(let line of input){
    line.sort((a, b) => a-b)
    let ribbonlength = line[0] * line[1] * line[2];
    let min = Math.min(... line)
    let bowLength = min * 2 + line[1] * 2;
    result += bowLength;
    result += ribbonlength
}

console.log(result)