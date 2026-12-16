/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) 
{
    let result = new Array(nums.length);

    let left = 0;
    let right = nums.length - 1;

    let index = nums.length - 1;

    while (left <= right) {
        let leftside = nums[left] * nums[left];
        let rightside = nums[right] * nums[right];

        if (leftside > rightside) {
            result[index] = leftside;
            left++;
        } else {
            result[index] = rightside;
            right--;
        }

        index--;
    }

    return result;
    
};