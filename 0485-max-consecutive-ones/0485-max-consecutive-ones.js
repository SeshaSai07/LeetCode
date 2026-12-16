/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) 
{
    let left = 0;
    let max = 0;

    for (let right = 0; right < nums.length; right++) {
        if (nums[right] === 0) {
            left = right + 1;
        } else {
           max = Math.max(right - left + 1, max); 
        }
    }
   return max; 
};