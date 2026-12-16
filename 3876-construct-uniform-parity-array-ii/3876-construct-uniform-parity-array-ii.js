/**
 * @param {number[]} nums1
 * @return {boolean}
 */
var uniformArray = function(nums1) 
{
    if (Math.min(...nums1) % 2 === 1) {
        return true;
    }

    for (const num of nums1) {
        if (num % 2 === 1) {
            return false;
        }
    }
    return true;
};