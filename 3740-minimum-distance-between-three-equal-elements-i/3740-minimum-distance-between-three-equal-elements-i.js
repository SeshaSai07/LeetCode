/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDistance = function(nums) {
    const positions = new Map();

    // Store all indices for each number
    for (let i = 0; i < nums.length; i++) {
        if (!positions.has(nums[i])) {
            positions.set(nums[i], []);
        }

        positions.get(nums[i]).push(i);
    }

    let minDistance = Infinity;

    // Check consecutive groups of 3 equal elements
    for (const indices of positions.values()) {
        for (let i = 0; i < indices.length - 2; i++) {
            const distance = 2 * (indices[i + 2] - indices[i]);

            minDistance = Math.min(minDistance, distance);
        }
    }

    return minDistance === Infinity ? -1 : minDistance;
};