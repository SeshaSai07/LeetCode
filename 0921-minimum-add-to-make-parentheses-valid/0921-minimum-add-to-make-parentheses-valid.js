/**
 * @param {string} s
 * @return {number}
 */
var minAddToMakeValid = function(s) 
{
    let moves = 0;
    let add = 0;

    for (let str of s) {
        if (str === "(")  {
            moves++;
        } else {
            if (moves > 0) {
                moves--;
            } else {
                add++;
            }
        }
    }
    return moves + add;
    
};