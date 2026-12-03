// Run with node --inspect [filename] to debug
// Run with node --watch index.js to watch for changes and run

fs = require('fs');

const fullData = fs.readFileSync('source.txt', 'utf-8');
const shortData = fullData.slice(0, 10);

// Uncomment the fullData overwrite to run against the full dataset
let data = shortData;
data = fullData;

let charEnum = [];

"oygbvr".split('').forEach((char, index) => {
    charEnum[char] = index;
});

const sorted = data.split('').sort((a, b) => charEnum[b] - charEnum[a]).join('');


// Answer from Part 1

let result = 0;
let previousIndex = 0;

sorted.split('').forEach((char, index) => {
    charIndex = "roygbv".indexOf(char);
    let test = charIndex - previousIndex;
    if (test === 0) {
        result += 6;
    } else if (test < 0) {
        result += test + 6;
    } else {
        result += test;
    }

    previousIndex = charIndex;
});

// console.log(data);
// console.table(charEnum);
console.log(sorted);
console.log(result);