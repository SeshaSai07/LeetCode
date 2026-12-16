/**
 * @param {string[]} words1
 * @param {string[]} words2
 * @return {number}
 */
var countWords = function(words1, words2) 
{
    const map = new Map();
    const map2 = new Map();

    let result = 0;

    for (let res of words1) {
        map.set(res, (map.get(res) || 0) + 1);
    }

    for (let res2 of words2) {
        map2.set(res2, (map2.get(res2) || 0) + 1);
    }

    for (let[word, freq] of map) {
        if (freq === 1 && map2.get(word) == 1) {
            result++;
        }
    }
    return result;
};