/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function(n) {
    const result = [];

    function backtrack(current, open, close) {
        // Complete valid combination
        if (current.length === 2 * n) {
            result.push(current);
            return;
        }

        // Add opening bracket
        if (open < n) {
            backtrack(
                current + "(",
                open + 1,
                close
            );
        }

        // Add closing bracket only when valid
        if (close < open) {
            backtrack(
                current + ")",
                open,
                close + 1
            );
        }
    }

    backtrack("", 0, 0);

    return result;
};