/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDeletions = function(nums) {
    let minIndex = 0;
    let maxIndex = 0;

    // Find min and max indices
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] < nums[minIndex]) {
            minIndex = i;
        }

        if (nums[i] > nums[maxIndex]) {
            maxIndex = i;
        }
    }

    // Make sure minIndex comes before maxIndex
    let left = Math.min(minIndex, maxIndex);
    let right = Math.max(minIndex, maxIndex);

    // Option 1: remove both from the front
    let front = right + 1;

    // Option 2: remove both from the back
    let back = nums.length - left;

    // Option 3: remove left one from front
    // and right one from back
    let both = (left + 1) + (nums.length - right);

    return Math.min(front, back, both);
};