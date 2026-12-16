/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function(s) 
{
    const result = [-1];
    let count = 0;

    for (let i = 0; i < s.length; i++) 
    {
        if (s[i] === "(") {
            result.push(i);
        } else {
            result.pop();
            if (result.length === 0) {
                result.push(i)
            } else {
                count = Math.max(count, i - result[result.length - 1]);
            }
        }

    }
    return count;
};