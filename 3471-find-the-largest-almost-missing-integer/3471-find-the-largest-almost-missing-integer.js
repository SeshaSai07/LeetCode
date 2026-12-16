/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestInteger = function(nums, k) {
    const count = new Map();

    // Count how many subarrays of size k
    // contain each number
    for (let i = 0; i <= nums.length - k; i++) {
        const seen = new Set();

        for (let j = i; j < i + k; j++) {
            seen.add(nums[j]);
        }

        for (const num of seen) {
            count.set(num, (count.get(num) || 0) + 1);
        }
    }

    // Find the largest number appearing
    // in exactly one subarray
    let answer = -1;

    for (const [num, frequency] of count) {
        if (frequency === 1) {
            answer = Math.max(answer, num);
        }
    }

    return answer;
};