/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var minSumOfLengths = function(arr, target) {
    const n = arr.length;
    const INF = Infinity;

    // best[i] = minimum length of a valid subarray
    // completely within arr[0...i]
    const best = new Array(n).fill(INF);

    let left = 0;
    let sum = 0;
    let answer = INF;

    for (let right = 0; right < n; right++) {
        sum += arr[right];

        // Since all numbers are positive,
        // shrink the window when sum becomes too large.
        while (sum > target) {
            sum -= arr[left];
            left++;
        }

        // Current window has sum == target
        if (sum === target) {
            const length = right - left + 1;

            // A previous subarray must end before 'left'
            if (left > 0 && best[left - 1] !== INF) {
                answer = Math.min(
                    answer,
                    best[left - 1] + length
                );
            }

            // Store the shortest valid subarray found so far
            if (right === 0) {
                best[right] = length;
            } else {
                best[right] = Math.min(
                    best[right - 1],
                    length
                );
            }
        } else {
            // No valid subarray ending here
            if (right > 0) {
                best[right] = best[right - 1];
            }
        }
    }

    return answer === INF ? -1 : answer;
};