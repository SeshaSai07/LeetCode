/**
 * @param {string} s
 * @return {number}
 */
var maximumLengthSubstring = function(s) 
{
    let count = {};
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        let ch = s[right];

        count[ch] = (count[ch] || 0) + 1;

        // If any character occurs more than 2 times,
        // move left until the window becomes valid.
        while (count[ch] > 2) {
            count[s[left]]--;
            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
    
};