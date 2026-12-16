/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[]}
 */
var uncommonFromSentences = function(s1, s2) 
{
    const map = new Map();
    let arr1 = s1.split(" ");
    let arr2 = s2.split(" ");

    let result = [];

    for (let ch of arr1) {
        map.set(ch, (map.get(ch) || 0 ) + 1);
    }

    for (let ch2 of arr2) {
        map.set(ch2, (map.get(ch2) || 0) + 1);
    }

    for (let [key, value] of map) {
        if (value === 1) {
            result.push(key);
        }
    }
    return result;
};