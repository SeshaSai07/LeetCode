/**
 * @param {number[]} arr
 * @return {number[]}
 */
var arrayRankTransform = function(arr) 
{
    const sorted = [...arr].sort((a, b) => a - b);

    const rankMap = new Map();
    let rank = 1;

    for (const num of sorted) {
        if (!rankMap.has(num)) {
            rankMap.set(num, rank);
            rank++;
        }
    }
    return arr.map(num => rankMap.get(num));
};