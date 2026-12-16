/**
 * @param {number[]} arr
 * @return {boolean}
 */
var uniqueOccurrences = function(arr) 
{
    const map = new Map();
    for (let num of arr) {
        map.set(num, (map.get(num)|| 0) + 1);
    }

    let arr1 = [...map.values()];

    const set = new Set(arr1);
    return arr1.length === set.size;

};