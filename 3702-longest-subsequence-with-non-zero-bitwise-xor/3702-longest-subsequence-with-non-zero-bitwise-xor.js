/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function(nums) 
{
    let xor = 0;
    let hasNonZero = false;

    for (let num of nums) {
        xor ^= num;

        if (num !== 0) {
            hasNonZero = true;
        }
    }

    if (!hasNonZero) {
        return 0;
    }

    if (xor !== 0) {
        return nums.length;
    }

    return nums.length - 1;
    
};