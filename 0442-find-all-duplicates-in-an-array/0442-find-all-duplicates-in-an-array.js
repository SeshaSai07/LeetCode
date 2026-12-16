/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function(nums) 
{
    const map = new Map();

    const result = [];

    for (let num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    for (let [key, value] of map) {
        if (value === 2) {
            result.push(key);
        }
    }
    return result;
};