/**
 * @param {string} s
 * @return {boolean}
 */
var checkValidString = function(s) {
    let minOpen = 0;
    let maxOpen = 0;

    for (const ch of s) {
        if (ch === '(') {
            minOpen++;
            maxOpen++;
        } 
        else if (ch === ')') {
            minOpen--;
            maxOpen--;
        } 
        else {
            // '*' can be ')' or '(' or empty
            minOpen--;
            maxOpen++;
        }

        // Even the maximum possible opens went negative
        if (maxOpen < 0) {
            return false;
        }

        // We cannot have negative minimum opens
        minOpen = Math.max(0, minOpen);
    }

    return minOpen === 0;
};