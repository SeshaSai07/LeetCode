/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) 
{
    let max_sum = -Infinity;
    let current_sum = 0;

    for (let i = 0; i < nums.length; i++) {
        current_sum += nums[i];

    if (current_sum > max_sum) {
        max_sum = current_sum;
    }

    if (current_sum < 0) {
        current_sum = 0;
    }
}
    return max_sum;
    
};