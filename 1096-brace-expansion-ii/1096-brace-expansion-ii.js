/**
 * @param {string} expression
 * @return {string[]}
 */
var braceExpansionII = function(expression) {
    const result = new Set();

    function dfs(exp) {
        // No braces left -> complete word
        const close = exp.indexOf('}');

        if (close === -1) {
            result.add(exp);
            return;
        }

        // Find the matching opening brace
        const open = exp.lastIndexOf('{', close);

        const before = exp.substring(0, open);
        const inside = exp.substring(open + 1, close);
        const after = exp.substring(close + 1);

        // Expressions separated by comma
        const choices = inside.split(',');

        for (const choice of choices) {
            dfs(before + choice + after);
        }
    }

    dfs(expression);

    return Array.from(result).sort();
};