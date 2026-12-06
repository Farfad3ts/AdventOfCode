import * as fs from "fs"

let result : string = fs.readFileSync("input/day1.txt", "utf-8");
let acc : number = 0;
for (let i : number = 0; i < result.length; i++) {
    result[i] === "(" ? acc++ : acc--;
}

console.log(acc);