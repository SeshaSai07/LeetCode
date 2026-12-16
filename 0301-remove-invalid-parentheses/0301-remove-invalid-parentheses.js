/**
 * @param {string} s
 * @return {string[]}
 */
var removeInvalidParentheses = function(s) {
    const result = new Set();

    let removeLeft = 0;
    let removeRight = 0;

    // Find the minimum number of '(' and ')' to remove
    for (const ch of s) {
        if (ch === '(') {
            removeLeft++;
        } else if (ch === ')') {
            if (removeLeft > 0) {
                removeLeft--;
            } else {
                removeRight++;
            }
        }
    }

    function dfs(index, leftRemove, rightRemove, open, current) {

        // Invalid prefix
        if (open < 0) {
            return;
        }

        // No characters left
        if (index === s.length) {
            if (
                leftRemove === 0 &&
                rightRemove === 0 &&
                open === 0
            ) {
                result.add(current);
            }

            return;
        }

        const ch = s[index];

        // Option 1: Remove current character
        if (ch === '(' && leftRemove > 0) {
            dfs(
                index + 1,
                leftRemove - 1,
                rightRemove,
                open,
                current
            );
        }

        if (ch === ')' && rightRemove > 0) {
            dfs(
                index + 1,
                leftRemove,
                rightRemove - 1,
                open,
                current
            );
        }

        // Option 2: Keep current character
        if (ch === '(') {
            dfs(
                index + 1,
                leftRemove,
                rightRemove,
                open + 1,
                current + ch
            );
        } else if (ch === ')') {
            dfs(
                index + 1,
                leftRemove,
                rightRemove,
                open - 1,
                current + ch
            );
        } else {
            // Letter
            dfs(
                index + 1,
                leftRemove,
                rightRemove,
                open,
                current + ch
            );
        }
    }

    dfs(0, removeLeft, removeRight, 0, "");

    return [...result];
};