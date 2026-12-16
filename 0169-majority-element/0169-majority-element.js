/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {

    const map = new Map();
    const value = nums.length / 2;

    for (let num of nums) {
        map.set(num, (map.get(num) || 0) + 1);

        if (map.get(num) > value) {
        return num;
    }
    }
};