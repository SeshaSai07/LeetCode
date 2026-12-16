/**
 * @param {number} n
 * @return {number}
 */
var countCommas = function(n) 
{
    let ans = 0;
    for (let p = 1000; p <= n; p *= 1000) {
        ans += n - p + 1;
    }
    return ans;
    
};