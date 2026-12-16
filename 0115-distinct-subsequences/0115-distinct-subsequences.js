/*
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var numDistinct = function(s, t) {
    const dp = new Array(t.length + 1).fill(0);

    // One way to form an empty string
    dp[0] = 1;

    for (let i = 0; i < s.length; i++) {
        // Go backwards to avoid overwriting values
        for (let j = t.length - 1; j >= 0; j--) {
            if (s[i] === t[j]) {
                dp[j + 1] += dp[j];
            }
        }
    }

    return dp[t.length];
};