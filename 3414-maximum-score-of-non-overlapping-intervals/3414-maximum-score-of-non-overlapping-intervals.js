/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var maximumWeight = function(intervals) {
    const n = intervals.length;

    // Store original index
    const arr = intervals.map((x, i) => [
        x[0],
        x[1],
        x[2],
        i
    ]);

    // Sort by starting point
    arr.sort((a, b) => {
        if (a[0] !== b[0]) {
            return a[0] - b[0];
        }
        return a[1] - b[1];
    });

    // Find first interval whose start > end
    function findNext(end) {
        let left = 0;
        let right = n;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (arr[mid][0] > end) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    /*
        dp[i][k] = best result using intervals from i onwards
                   when we can select at most k intervals.

        [weight, indices]
    */
    const dp = Array.from(
        { length: n + 1 },
        () => Array(5).fill(null)
    );

    // IMPORTANT:
    // If we can select 0 intervals, answer is always weight 0
    // with an empty list.
    for (let i = 0; i <= n; i++) {
        dp[i][0] = [0, []];
    }

    // At the end, weight is 0 for any remaining number of choices
    for (let k = 1; k <= 4; k++) {
        dp[n][k] = [0, []];
    }

    // Compare two answers
    function better(a, b) {
        // Higher weight is better
        if (a[0] !== b[0]) {
            return a[0] > b[0] ? a : b;
        }

        // Same weight -> lexicographically smaller indices
        const A = a[1];
        const B = b[1];

        for (let i = 0; i < Math.min(A.length, B.length); i++) {
            if (A[i] !== B[i]) {
                return A[i] < B[i] ? a : b;
            }
        }

        return A.length <= B.length ? a : b;
    }

    // Build DP from right to left
    for (let i = n - 1; i >= 0; i--) {

        for (let k = 1; k <= 4; k++) {

            // Option 1: Don't select this interval
            const skip = dp[i + 1][k];

            // Option 2: Select this interval
            const next = findNext(arr[i][1]);

            const nextState = dp[next][k - 1];

            const indices = [
                arr[i][3],
                ...nextState[1]
            ];

            // We need indices in increasing order
            indices.sort((a, b) => a - b);

            const take = [
                arr[i][2] + nextState[0],
                indices
            ];

            dp[i][k] = better(skip, take);
        }
    }

    return dp[0][4][1];
};