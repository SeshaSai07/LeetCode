/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var numberOfSets = function(n, k) {
    const MOD = 1000000007;

    const f = Array.from(
        { length: n + 1 },
        () => new Array(k + 1).fill(0)
    );

    const g = Array.from(
        { length: n + 1 },
        () => new Array(k + 1).fill(0)
    );

    // No segment using the first point
    f[1][0] = 1;

    for (let i = 2; i <= n; i++) {
        for (let j = 0; j <= k; j++) {

            // Do not end a segment at the current point
            f[i][j] = (f[i - 1][j] + g[i - 1][j]) % MOD;

            // Keep the current segment open
            g[i][j] = g[i - 1][j];

            if (j > 0) {

                // Start a new segment
                g[i][j] =
                    (g[i][j] + f[i - 1][j - 1]) % MOD;

                // Continue a segment and end it here
                g[i][j] =
                    (g[i][j] + g[i - 1][j - 1]) % MOD;
            }
        }
    }

    return (f[n][k] + g[n][k]) % MOD;
};