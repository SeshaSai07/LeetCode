/**
 * @param {string} s
 * @return {number}
 */
var myAtoi = function(s) 
{
    let i = 0;
    let n = s.length;
    let sign = 1;
    let result = 0;

    // 1. Skip leading whitespace
    while (i < n && s[i] === ' ') i++;

    // 2. Check sign
    if (i < n && (s[i] === '+' || s[i] === '-')) {
        sign = s[i] === '-' ? -1 : 1;
        i++;
    }

    // 3. Process digits
    while (i < n && s[i] >= '0' && s[i] <= '9') {
        let digit = s[i] - '0';

        // 4. Handle overflow BEFORE adding digit
        if (result > Math.floor((2**31 - 1) / 10) || 
           (result === Math.floor((2**31 - 1) / 10) && digit > 7)) {
            return sign === 1 ? 2**31 - 1 : -(2**31);
        }

        result = result * 10 + digit;
        i++;
    }

    return result * sign;
    
};