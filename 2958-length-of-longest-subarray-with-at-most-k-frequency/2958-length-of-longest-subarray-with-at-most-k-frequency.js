/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubarrayLength = function(nums, k) 
{
    let left = 0;
    let maxLength = 0;
    let frequency = new Map();

    for (let right = 0; right < nums.length; right++) {
        frequency.set(
            nums[right],
            (frequency.get(nums[right]) || 0) + 1
        );

        while (frequency.get(nums[right]) > k) {
            frequency.set(
                nums[left],
                frequency.get(nums[left]) - 1
            );

            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
    
};