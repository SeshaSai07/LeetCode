/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var resultArray = function(nums, k) {

    const result = new Array(k).fill(0);

    let dp = new Array(k).fill(0);

    for (const num of nums) {

        const newDp = new Array(k).fill(0);

        const rem = num % k;
        newDp[rem]++;

        for (let r = 0; r < k; r++) {

            if (dp[r] > 0) {

                const newRem = (r * rem) % k;

                newDp[newRem] += dp[r];
            }
        }

        dp = newDp;

        for (let r = 0; r < k; r++) {
            result[r] += dp[r];
        }
    }

    return result;
};