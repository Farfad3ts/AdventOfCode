import * as fs from "fs"

const input : number[][] = fs.readFileSync("input/day2.txt", "utf8").split("\r\n").map(v => v.split("x").map(x => Number(x)))

let result : number = 0
for (const line of input) {
    const length : number = line[0] * line[1];
    const width : number = line[1] * line[2];
    const heigth : number = line[2] * line[0];
    const min : number = Math.min(length, width, heigth)
    let wrapOrder : number = (2 * length + 2 * width + 2 * heigth + min);
    result += wrapOrder;
}

console.log(result)