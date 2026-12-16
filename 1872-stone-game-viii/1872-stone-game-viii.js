/**
 * @param {number[]} stones
 * @return {number}
 */
var stoneGameVIII = function(stones) {
    let n = stones.length;

    // Step 1: Convert stones into prefix sums
    for (let i = 1; i < n; i++) {
        stones[i] = stones[i] + stones[i - 1];
    }

    // If Alice takes all stones immediately
    let best = stones[n - 1];

    // Step 2: Work backwards
    for (let i = n - 2; i > 0; i--) {
        best = Math.max(best, stones[i] - best);
    }

    return best;
};