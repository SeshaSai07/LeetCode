/**
 * @param {string} num
 * @param {number} t
 * @return {string}
 */
var smallestNumber = function(num, t) {
    let temp = t;
    for (let i = 2; i <= 9; i++) {
        while (temp % i === 0) temp /= i;
    }
    if (temp > 1) return "-1";

    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const n = num.length;
    const rem = new Array(n + 1).fill(0);
    rem[0] = t;
    let pos = n - 1;

    for (let i = 0; i < n; i++) {
        if (num[i] === '0') {
            pos = i;
            break;
        }
        rem[i + 1] = rem[i] / gcd(rem[i], parseInt(num[i]));
    }

    if (rem[n] === 1 && pos === n - 1 && num[pos] !== '0') return num;

    for (let i = pos; i >= 0; i--) {
        const startDigit = (i < n) ? parseInt(num[i]) + 1 : 1;
        for (let d = startDigit; d <= 9; d++) {
            let tNow = rem[i] / gcd(rem[i], d);
            let suffix = [];
            let currT = tNow;
            for (let j = n - 1; j > i; j--) {
                for (let v = 9; v >= 1; v--) {
                    if (currT % v === 0) {
                        suffix.push(v);
                        currT /= v;
                        break;
                    }
                }
            }
            if (currT === 1) {
                return num.substring(0, i) + d + suffix.reverse().join('');
            }
        }
    }

    let currT = t;
    let digits = [];
    for (let v = 9; v >= 2; v--) {
        while (currT % v === 0) {
            digits.push(v);
            currT /= v;
        }
    }
    digits.sort((a, b) => a - b);
    const reqLen = Math.max(n + 1, digits.length);
    const ones = "1".repeat(reqLen - digits.length);
    return ones + digits.join('');
};
