import * as crypto from "crypto"

let stringToHash: string = "yzbqklnj";

let isHashGood : boolean = false;
let index : number = 0;
while (isHashGood == false) {
    let hashedInput : string = stringToHash + index
    let hash : string = crypto.createHash('md5').update(hashedInput).digest('hex');
    if (hash[0] == "0" && hash[1] == "0" && hash[2] == "0" && hash[3] == "0" && hash[4] == "0" && hash[5] == "0") {
        isHashGood = true;
    }
    else{
        index++
    }
}

console.log(index)