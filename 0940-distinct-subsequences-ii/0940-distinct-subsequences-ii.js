/** 
 * @param {string} s
 * @return {number}
 */
var distinctSubseqII = function(s) {
    const MOD = 1000000007;

    // dp[i] = number of distinct subsequences
    // ending with character ('a' + i)
    const dp = new Array(26).fill(0);

    let total = 0;

    for (const char of s) {
        const index = char.charCodeAt(0) - 97;

        // New subsequences ending with char:
        // char itself + all previous subsequences + char
        const newCount = (total + 1) % MOD;

        // Remove the old subsequences ending with this character
        total = (total + newCount - dp[index] + MOD) % MOD;

        // Update subsequences ending with this character
        dp[index] = newCount;
    }

    return total;
};