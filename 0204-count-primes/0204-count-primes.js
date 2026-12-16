/**
 * @param {number} n
 * @return {number}
 */
var countPrimes = function(n) 
{
    const isPrime = new Array(n).fill(true);

    if (n > 0) isPrime[0] = false;
    if (n > 1) isPrime[1] = false;

    for (let i = 2; i < n; i++) {
        if (isPrime[i]) {
            for (let j = i * 2; j < n; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    let count = 0;
    for (let i = 2; i < n; i++) {
        if (isPrime[i]) {
            count++;
        }
    }
    return count;
};