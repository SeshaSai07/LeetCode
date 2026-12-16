/**
 * @param {string} seq
 * @return {number[]}
 */
var maxDepthAfterSplit = function(seq) 
{
    let result = [];
    let depth = 0;

    for (let s of seq) {
        if (s === "(") {
            depth++;
            result.push(depth % 2);
        }

        else  {
            result.push(depth % 2);
            depth--;
        }
    } 
    return result;
};