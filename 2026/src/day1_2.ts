import * as fs from "fs"

const input = fs.readFileSync("input/day1.txt", "utf-8").split("\n").map(Number).sort();

let result = new Map<number, number>();

for(let i = 0; i < input.length; i++) {
    if(result.get(input[i]) == undefined){
        result.set(input[i], 0)
    }
    result.set(input[i], (result.get(input[i]) ?? 0) + 1);
}

const sortedArray = Array.from(result).sort((a, b) => a[1] - b[1]);
const sortedMap = new Map(sortedArray);
const iterator = sortedMap.keys();
let acc = 1;
for(let i = 0; i < 3; ++i){
    acc *= iterator.next().value ?? 0;
}
console.log(sortedMap)
console.log(acc);