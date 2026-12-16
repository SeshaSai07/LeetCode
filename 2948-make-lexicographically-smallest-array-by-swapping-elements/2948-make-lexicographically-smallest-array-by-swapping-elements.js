/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number[]}
 */
var lexicographicallySmallestArray = function(nums, limit) {
    let n = nums.length;

    // Store value and original index
    let arr = [];

    for (let i = 0; i < n; i++) {
        arr.push([nums[i], i]);
    }

    // Sort by value
    arr.sort((a, b) => a[0] - b[0]);

    let result = new Array(n);

    let start = 0;

    while (start < n) {
        let end = start;

        // Find all values that belong to the same group
        while (
            end + 1 < n &&
            arr[end + 1][0] - arr[end][0] <= limit
        ) {
            end++;
        }

        // Get original indices of this group
        let indices = [];

        for (let i = start; i <= end; i++) {
            indices.push(arr[i][1]);
        }

        // Smallest index gets smallest value
        indices.sort((a, b) => a - b);

        for (let i = 0; i < indices.length; i++) {
            result[indices[i]] = arr[start + i][0];
        }

        start = end + 1;
    }

    return result;
};