/**
 * @param {string} s
 * @return {string[]}
 */
var maxNumOfSubstrings = function(s) {
    const n = s.length;

    const first = new Array(26).fill(n);
    const last = new Array(26).fill(-1);

    // Find first and last occurrence of every character
    for (let i = 0; i < n; i++) {
        const index = s.charCodeAt(i) - 97;

        first[index] = Math.min(first[index], i);
        last[index] = i;
    }

    const intervals = [];

    // Build the smallest valid interval for each character
    for (let c = 0; c < 26; c++) {
        if (first[c] === n) {
            continue;
        }

        let left = first[c];
        let right = last[c];
        let valid = true;

        for (let i = left; i <= right; i++) {
            const index = s.charCodeAt(i) - 97;

            // This character occurs before our starting position,
            // so this interval cannot be valid.
            if (first[index] < left) {
                valid = false;
                break;
            }

            // We must include all occurrences of this character.
            right = Math.max(right, last[index]);
        }

        if (valid) {
            intervals.push([left, right]);
        }
    }

    // Earliest ending interval first
    intervals.sort((a, b) => a[1] - b[1]);

    const result = [];
    let previousEnd = -1;

    for (const [left, right] of intervals) {
        if (left > previousEnd) {
            result.push(s.substring(left, right + 1));
            previousEnd = right;
        }
    }

    return result;
};