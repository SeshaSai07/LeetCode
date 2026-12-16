/**
 * @param {number[]} nums
 * @return {number}
 */
var findLengthOfLCIS = function(nums) 
{
    let right = 0;
    let count = 0;
    let result = 0;

    for (let i = 0; i < nums.length; i++) {
        if (i === 0 || nums[i - 1] < nums[i]) {
            count++;
            result = Math.max(result, count);
        } else {
            count = 1;
        }
    
    }

    return result;
    
};