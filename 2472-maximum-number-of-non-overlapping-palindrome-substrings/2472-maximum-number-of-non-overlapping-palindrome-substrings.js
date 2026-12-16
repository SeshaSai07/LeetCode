/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxPalindromes = function(s, k) {
    const n = s.length;

    // isPal[i][j] = true if s[i...j] is a palindrome
    const isPal = Array.from(
        { length: n },
        () => new Array(n).fill(false)
    );

    // Build palindrome table
    for (let i = n - 1; i >= 0; i--) {
        for (let j = i; j < n; j++) {

            if (
                s[i] === s[j] &&
                (j - i <= 2 || isPal[i + 1][j - 1])
            ) {
                isPal[i][j] = true;
            }
        }
    }

    // dp[i] = maximum number of valid palindromes
    // using the first i characters
    const dp = new Array(n + 1).fill(0);

    for (let i = 1; i <= n; i++) {

        // Don't use a palindrome ending at i-1
        dp[i] = dp[i - 1];

        // Try every possible starting position
        for (let start = 0; start <= i - k; start++) {

            if (isPal[start][i - 1]) {
                dp[i] = Math.max(
                    dp[i],
                    dp[start] + 1
                );
            }
        }
    }

    return dp[n];
};