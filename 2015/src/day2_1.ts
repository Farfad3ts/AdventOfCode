import * as fs from "fs"

const input : number[][] = fs.readFileSync("input/day2.txt", "utf8").split("\r\n").map(v => v.split("x").map(x => Number(x)))


let result = 0
for (let line of input) {
    let length = line[0] * line[1];
    let width = line[1] * line[2];
    let heigth = line[2] * line[0];
    const min = Math.min(length, width, heigth)
    let wrapOrder = (2 * length + 2 * width + 2 * heigth + min);
    result += wrapOrder;
}

console.log(result)