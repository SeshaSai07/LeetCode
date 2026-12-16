/**
 * @param {number[]} piles
 * @return {number}
 */
var stoneGameII = function(piles) 
{
     const n = piles.length;

    // suffix[i] = sum of piles from i to the end
    const suffix = new Array(n + 1).fill(0);

    for (let i = n - 1; i >= 0; i--) {
        suffix[i] = suffix[i + 1] + piles[i];
    }

    const memo = new Map();

    function dfs(i, M) {
        // No piles left
        if (i >= n) {
            return 0;
        }

        const key = i + "," + M;

        if (memo.has(key)) {
            return memo.get(key);
        }

        let best = 0;

        // Take X piles, where 1 <= X <= 2 * M
        for (let X = 1; X <= 2 * M && i + X <= n; X++) {
            // Current player gets all remaining stones
            // minus what the opponent can get
            const opponent = dfs(i + X, Math.max(M, X));

            const current = suffix[i] - opponent;

            best = Math.max(best, current);
        }

        memo.set(key, best);

        return best;
    }

    return dfs(0, 1);
    
};