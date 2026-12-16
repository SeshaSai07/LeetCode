/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFrequencyElements = function(nums) 
{
    const map = new Map();
    for (const num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    let max_freq = 0;
    for (const freq of map.values()) {
        max_freq = Math.max(max_freq, freq);
    }
    
    let result = 0;
    for (const freq of map.values()) {
        if (freq === max_freq) {
            result += freq;
        }
    }
    return result;
};