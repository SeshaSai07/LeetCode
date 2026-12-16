/**
 * @param {string} s
 * @return {string}
 */
var removeOuterParentheses = function(s) 
{
    let count = 0;
    let sb = [];

    for (let str of s) {
        if (str === "(") {
            count++;

            if (count > 1) {
                sb.push(str);
            }
        } else {
            count--;
            if (count > 0) {
                sb.push(str);
            }
        }
    }
 return sb.join("");   
};