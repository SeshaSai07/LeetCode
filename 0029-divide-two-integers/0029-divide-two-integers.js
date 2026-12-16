/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function(dividend, divisor) 
{
     const INT_MAX = 2**31 - 1;
    const INT_MIN = -(2**31);

    // Edge cases
    if (divisor === 1) return dividend;
    if (divisor === -1) {
        if (dividend === INT_MIN) return INT_MAX;
        return -dividend;
    }

    let sign = (dividend > 0) ^ (divisor > 0) ? -1 : 1;

    let dvd = Math.abs(dividend);
    let dvs = Math.abs(divisor);
    let result = 0;

    while (dvd >= dvs) {
        let temp = dvs;
        let multiple = 1;
        
        while (dvd >= temp * 2) {
            temp = temp * 2;
            multiple = multiple * 2;
        }

        dvd -= temp;
        result += multiple;
    }

    return sign === 1 ? result : -result;
};