/**
 * @param {number} num
 * @return {boolean}
 */
var isPerfectSquare = function(num) 
{
    if (num < 2) {
        return true;
    }

    let left = 2;
    let right = Math.floor(num / 2);

    while (left <= right) {
        const mid  = Math.floor((left + right) / 2);
        const squared = mid * mid;

        if (num === squared) {
            return true;
        } else if (num > squared) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return false;
};