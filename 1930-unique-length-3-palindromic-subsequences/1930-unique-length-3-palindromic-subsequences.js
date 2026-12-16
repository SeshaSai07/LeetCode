/**
 * @param {string} s
 * @return {number}
 */
var countPalindromicSubsequence = function(s) 
{
      let res = 0;

    for (let ch = 0; ch < 26; ch++) {
        let c = String.fromCharCode(97 + ch);

        let left = s.indexOf(c);
        let right = s.lastIndexOf(c);

        if (left !== -1 && right !== -1 && left < right) {
            let set = new Set();

            for (let i = left + 1; i < right; i++) {
                set.add(s[i]);
            }

            res += set.size;
        }
    }

    return res;
    
};