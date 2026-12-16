/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) 
{
    let low = 0;
    let high = nums.length - 1;

    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        let mid_num = nums[mid]; 

        if (mid_num ===  target) {
            return mid;
        }

        if (target < mid_num) {
            high = mid - 1;
        }

        if (target > mid_num) {
            low = mid + 1;
        }
    }
    return -1;
};