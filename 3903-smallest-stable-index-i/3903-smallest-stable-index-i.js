/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var firstStableIndex = function(nums, k) {
    const n = nums.length;
    const suffixMin = new Array(n);

    // Store minimum value from i to n - 1
    suffixMin[n - 1] = nums[n - 1];

    for (let i = n - 2; i >= 0; i--) {
        suffixMin[i] = Math.min(nums[i], suffixMin[i + 1]);
    }

    let prefixMax = nums[0];

    // Find the smallest stable index
    for (let i = 0; i < n; i++) {
        prefixMax = Math.max(prefixMax, nums[i]);

        if (prefixMax - suffixMin[i] <= k) {
            return i;
        }
    }

    return -1;
};