/**
 * @param {string} s
 * @return {number}
 */
var minInsertions = function(s) 
{
    let oc = 0;
    let ins = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
            oc++;
        }
        else if (i + 1 < s.length && s[i + 1] === ')') {
            if (oc > 0) oc--;
            else
            ins++;
            i++;
        } 
        else 
        {
            if (oc > 0) {
                oc--;
                ins++;
            }
            else
            {
                ins += 2;
            }
        }
    }
    return ins + 2 * oc;
};