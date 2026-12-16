/**
 * @param {string} s
 * @return {number}
 */
var maxDepth = function(s) 
{
    let count = 0;
    let result = 0;

    for (let ch of s) {
        if (ch === ")") {
            count--;
        } 
        if (ch !== "(") {
            continue;
        }
        count++;
        if (result < count) {
            result = count;
        }
    }
   return result; 
};