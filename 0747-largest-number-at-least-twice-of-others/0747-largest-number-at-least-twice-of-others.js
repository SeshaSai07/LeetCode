/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function(nums) 
{
    let max = 0;
    let maxIndex = 0;

    for (let i = 0; i < nums.length; i++) {
        if (max < nums[i]) 
        {
            max = nums[i];
            maxIndex = i;
        }
    }
    
    for (let j = 0; j < nums.length; j++) {
        if (j !== maxIndex && max < nums[j] * 2) {
            return -1;
        }
    }
    return maxIndex;
};