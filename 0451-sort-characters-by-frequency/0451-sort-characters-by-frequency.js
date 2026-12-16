/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function(s) 
{
    const map = new Map();

    for (let str of s) {
        map.set(str, (map.get(str) || 0) + 1);
    }

    const result = [...map];

    result.sort((a, b) => b[1] - a[1]);

    const res = result.map(([char, freq]) => char.repeat(freq)).join("");

    return res;
    
};