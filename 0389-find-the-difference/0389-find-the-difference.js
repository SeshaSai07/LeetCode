/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */
var findTheDifference = function(s, t) 
{
    const map = new Map();

    for (let str of s) {
        map.set(str, (map.get(str) || 0) + 1);
    }

    for (let str of t) {
        map.set(str, (map.get(str) || 0) - 1);
    }

    for (let [key, value] of map) {
        if (value < 0) {
            return key;
        }
    }
    
};