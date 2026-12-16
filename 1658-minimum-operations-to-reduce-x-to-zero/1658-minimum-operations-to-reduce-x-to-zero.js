/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minOperations = function(nums, x) {
    const n = nums.length;

    // Find total sum
    let total = 0;

    for (const num of nums) {
        total += num;
    }

    // Sum of the subarray we want to keep
    const target = total - x;

    // Impossible
    if (target < 0) {
        return -1;
    }

    // Need to remove every element
    if (target === 0) {
        return n;
    }

    let left = 0;
    let sum = 0;
    let maxLength = -1;

    for (let right = 0; right < n; right++) {
        sum += nums[right];

        // Shrink window if sum becomes too large
        while (sum > target) {
            sum -= nums[left];
            left++;
        }

        // Found a valid subarray
        if (sum === target) {
            maxLength = Math.max(
                maxLength,
                right - left + 1
            );
        }
    }

    // No valid subarray
    if (maxLength === -1) {
        return -1;
    }

    return n - maxLength;
};