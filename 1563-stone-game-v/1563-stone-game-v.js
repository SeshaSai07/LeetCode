/**
 * @param {number[]} stoneValue
 * @return {number}
 */
var stoneGameV = function(stoneValue) {
    const n = stoneValue.length;

    // Prefix sum
    const prefix = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + stoneValue[i];
    }

    // dp[i][j] = maximum score Alice can get
    // from subarray i...j
    const dp = Array.from(
        { length: n },
        () => new Array(n).fill(0)
    );

    // Length of subarray
    for (let len = 2; len <= n; len++) {

        for (let i = 0; i + len <= n; i++) {

            const j = i + len - 1;

            // Try every possible split
            for (let k = i; k < j; k++) {

                const leftSum = prefix[k + 1] - prefix[i];
                const rightSum = prefix[j + 1] - prefix[k + 1];

                if (leftSum < rightSum) {
                    dp[i][j] = Math.max(
                        dp[i][j],
                        leftSum + dp[i][k]
                    );
                } 
                else if (leftSum > rightSum) {
                    dp[i][j] = Math.max(
                        dp[i][j],
                        rightSum + dp[k + 1][j]
                    );
                } 
                else {
                    dp[i][j] = Math.max(
                        dp[i][j],
                        leftSum + dp[i][k],
                        rightSum + dp[k + 1][j]
                    );
                }
            }
        }
    }

    return dp[0][n - 1];
};