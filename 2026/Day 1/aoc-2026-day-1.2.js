// Run with node --inspect [filename] to debug
// Run with node --watch index.js to watch for changes and run

fs = require('fs');

const fullData = JSON.parse(fs.readFileSync('source.json', 'utf-8'));
const shortData = fullData.slice(0, 10);

// Uncomment the fullData overwrite to run against the full dataset
let data = shortData;
data = fullData;

let valueCount = new Array();

data.forEach(item => {
    if (!valueCount[item]) {
        valueCount[item] = 1;
    } else {
        valueCount[item]++;
    }
});

const sortedValueCount = Object.entries(valueCount).sort((a, b) => a[1] - b[1]);

const topThreeProduct = sortedValueCount[0][0] *
    sortedValueCount[1][0] *
    sortedValueCount[2][0];

console.log(topThreeProduct);



console.table(sortedValueCount.slice(0, 10));   