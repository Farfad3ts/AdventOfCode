import * as fs from "fs"

const input : number[][] = fs.readFileSync("input/day2.txt", "utf8").split("\r\n").map(v => v.split("x").map(x => Number(x)))

let result : number = 0
for(let line of input){
    line.sort((a, b) => a-b)
    const ribbonlength : number = line[0] * line[1] * line[2];
    const min : number = Math.min(... line)
    const bowLength : number = min * 2 + line[1] * 2;
    result += bowLength + ribbonlength;
}

console.log(result)