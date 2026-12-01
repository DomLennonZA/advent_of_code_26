const assert = require('node:assert');

function calc(input, findLowest = false) {
    const numIds = 3;
    let result = 1;
    let top = [];
    let map = {};
    const compareFunc = findLowest ? (a, b) => a < b : (a, b) => a > b;

    let arr = input.split("\n");
    for (let i = 0; i < arr.length; i++) {
        if (!map[arr[i]]) {
            map[arr[i]] = 0;
        }

        map[arr[i]] += 1;
    }

    for (const id in map) {
        const val = map[id];
        if (top.length < numIds || compareFunc(val, top[top.length - 1][1])) {
            let i = top.length;
            while (i > 0 && compareFunc(val, top[i - 1][1])) {
                i--;
            }
            top.splice(i, 0, [id, val]);
            if (top.length > 3) {
                top.pop();
            }
        }
    }

    for (var i = 0; i < top.length; i++) {
        result *= Number.parseInt(top[i][0]);
    }

    return result;
}

const input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

assert.strictEqual(calc(input), 186276)
assert.strictEqual(calc(input, true), 193050)
console.log("PASSED");