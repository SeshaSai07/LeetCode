/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function(s) 
{
    const map = new Map();
    let length = 0;
    let hasOdd = false;

    for (let str of s) {
        map.set(str,(map.get(str) || 0) + 1);
    }

    for (let [key, value] of map) {
        length += Math.floor(value / 2) * 2;

        if (value % 2 === 1) {
            hasOdd = true;
        } 

    }
    if (hasOdd) {
    length++;
    }

    return length;
    
};