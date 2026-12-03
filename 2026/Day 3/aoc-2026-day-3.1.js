// Run with node --inspect [filename] to debug
// Run with node --watch index.js to watch for changes and run

fs = require('fs');

// functions
function isTree(x, y) {
    if (data[y] && data[y][x] === '#') return true;
}

function isSquare(x, y, width) {
    if (isTree(x, y) && isTree(x + width, y) && isTree(x + width, y + width) && isTree(x, y + width)) return true;
}

const fullData = fs.readFileSync('source.txt', 'utf-8').split("\r\n").map(line => line.split(''));

// Uncomment the fullData overwrite to run against the full dataset
let data = fullData;
let trees = 0;

data.forEach((v1, y) => {
    v1.forEach((v2, x) => {
        for (let w = 1; w < v1.length; w++) {
            if (isSquare(x, y, w)) trees++;
        }
    });
})

console.table(data);
console.log(trees)