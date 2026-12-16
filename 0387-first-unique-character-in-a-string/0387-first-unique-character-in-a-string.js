/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) 
{
     let frequency = {};

    // Step 1: Count frequency of each character
    for (let i = 0; i < s.length; i++) {

        if (frequency[s[i]]) {
            frequency[s[i]]++;
        } else {
            frequency[s[i]] = 1;
        }

    }

    // Step 2: Find the first character with frequency 1
    for (let i = 0; i < s.length; i++) {

        if (frequency[s[i]] === 1) {
            return i;
        }

    }

    return -1;
    
};