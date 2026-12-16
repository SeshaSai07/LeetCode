/**
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
var findKthSmallest = function(coins, k) {
    const n = coins.length;

    function gcd(a, b) {
        while (b !== 0) {
            let temp = a % b;
            a = b;
            b = temp;
        }
        return a;
    }

    // Count how many different amounts <= x
    // can be formed using at least one coin denomination.
    function count(x) {
        let total = 0;

        // Inclusion-exclusion
        for (let mask = 1; mask < (1 << n); mask++) {
            let lcm = 1;
            let bits = 0;
            let valid = true;

            for (let i = 0; i < n; i++) {
                if (mask & (1 << i)) {
                    bits++;

                    const g = gcd(lcm, coins[i]);
                    lcm = (lcm / g) * coins[i];

                    // LCM is already larger than x
                    if (lcm > x) {
                        valid = false;
                        break;
                    }
                }
            }

            if (!valid) continue;

            const amount = Math.floor(x / lcm);

            if (bits % 2 === 1) {
                total += amount;
            } else {
                total -= amount;
            }
        }

        return total;
    }

    // Smallest possible amount
    let left = 1;

    // The answer cannot be larger than
    // k * the smallest coin.
    let right = Math.min(...coins) * k;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (count(mid) >= k) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
};