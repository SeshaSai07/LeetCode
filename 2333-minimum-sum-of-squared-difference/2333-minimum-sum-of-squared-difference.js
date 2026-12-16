/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k1
 * @param {number} k2
 * @return {number}
 */
var minSumSquareDiff = function(nums1, nums2, k1, k2) {
    let k = k1 + k2;
    const n = nums1.length;
    const d = [];

    let total = 0;

    for (let i = 0; i < n; i++) {
        d.push(Math.abs(nums1[i] - nums2[i]));
        total += d[i];
    }

    if (total <= k)
        return 0;

    d.sort((a, b) => b - a);
    d.push(0);

    for (let i = 1; i <= n; i++) {
        const cost = (d[i - 1] - d[i]) * i;

        if (cost > k) {
            const q = Math.floor(k / i);
            const r = k % i;
            const hi = d[i - 1] - q;

            let res = hi * hi * (i - r)
                    + (hi - 1) * (hi - 1) * r;

            for (let j = i; j < n; j++)
                res += d[j] * d[j];

            return res;
        }

        k -= cost;
    }

    return 0;
};