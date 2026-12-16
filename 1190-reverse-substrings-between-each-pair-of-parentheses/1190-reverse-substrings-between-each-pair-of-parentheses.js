/**
 * @param {string} s
 * @return {string}
 */
var reverseParentheses = function(s) {
    const stack = [];

    for (const ch of s) {
        if (ch === ')') {
            const temp = [];

            // Pop until '('
            while (stack[stack.length - 1] !== '(') {
                temp.push(stack.pop());
            }

            // Remove '('
            stack.pop();

            // The popped characters are already reversed
            stack.push(...temp);
        } else {
            stack.push(ch);
        }
    }

    return stack.join('');
};