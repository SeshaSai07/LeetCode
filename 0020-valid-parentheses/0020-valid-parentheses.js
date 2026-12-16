/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) 
{
    const str = [];

    for (let st of s) {
        if (st === "{" || st === "(" || st === "[") {
            str.push(st);
        }

        else { 
            if (str.length === 0) return false;

        const top = str.pop();

        if ((st === ")" && top !=="(") || (st === "}" && top !== "{") || (st === "]" && top !== "[")) {
            return false;
        }

    }

}

    return str.length === 0
    
};