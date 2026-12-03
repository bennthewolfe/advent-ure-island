// Run with node --inspect [filename] to debug
// Run with node --watch index.js to watch for changes and run

fs = require('fs');

const fullData = fs.readFileSync('source.txt', 'utf-8');
const shortData = fullData.slice(0, 10);

// Uncomment the fullData overwrite to run against the full dataset
let data = shortData;
data = fullData;

let result = 0;
let previousIndex = 0;

data.split('').forEach((char, index) => {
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
console.log(result);