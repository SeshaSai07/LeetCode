/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function(nums) 
{
    const map = new Map();

    const result = [];
    for (let num of nums) {
        map.set(num, (map.get(num) ||0) + 1);
    }

    for (let [key, value] of map) {
        if (value > 1) {
            result.push(key);
        }
    } 
    

    for (let i = 1; i <= nums.length; i++) {
        if (!map.has(i)) {
            result.push(i);
        }
    }

    return result;
};