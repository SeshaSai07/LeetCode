/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) 
{
    nums1.sort((a, b) => a - b);
    nums2.sort((a, b) => a - b);

    const result = [];
    let i = 0; 
    let j = 0;

    while (i < nums1.length && j < nums2.length) 
    {
        if (nums1[i] === nums2[j]) {
            const val = nums1[i];
            result.push(val);

            while (i < nums1.length && nums1[i] === val) i++;
            while (j < nums2.length && nums2[j] === val) j++;
        } else if (nums1[i] < nums2[j]) {
            i++;
        } else {
            j++;
        }
    }
    return result;
};