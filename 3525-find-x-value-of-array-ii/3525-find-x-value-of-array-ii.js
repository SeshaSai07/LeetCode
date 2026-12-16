/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var resultArray = function(nums, k, queries) {
    const n = nums.length;

    // Each node:
    // prod = product of the complete segment % k
    // cnt[r] = number of non-empty prefixes
    //          whose product % k == r
    const tree = Array.from(
        { length: 4 * n },
        () => ({
            prod: 0,
            cnt: new Array(k).fill(0)
        })
    );

    function merge(left, right) {
        const node = {
            prod: (left.prod * right.prod) % k,
            cnt: new Array(k).fill(0)
        };

        // Prefixes completely inside the left segment
        for (let r = 0; r < k; r++) {
            node.cnt[r] += left.cnt[r];
        }

        // Prefixes that use the whole left segment
        // and then a prefix of the right segment
        for (let r = 0; r < k; r++) {
            const newRemainder =
                (left.prod * r) % k;

            node.cnt[newRemainder] += right.cnt[r];
        }

        return node;
    }

    function build(index, left, right) {
        if (left === right) {
            const value = nums[left] % k;

            tree[index].prod = value;
            tree[index].cnt[value] = 1;

            return;
        }

        const mid = Math.floor((left + right) / 2);

        build(index * 2, left, mid);
        build(index * 2 + 1, mid + 1, right);

        tree[index] = merge(
            tree[index * 2],
            tree[index * 2 + 1]
        );
    }

    function update(index, left, right, position, value) {
        if (left === right) {
            value %= k;

            tree[index].prod = value;
            tree[index].cnt.fill(0);
            tree[index].cnt[value] = 1;

            return;
        }

        const mid = Math.floor((left + right) / 2);

        if (position <= mid) {
            update(
                index * 2,
                left,
                mid,
                position,
                value
            );
        } else {
            update(
                index * 2 + 1,
                mid + 1,
                right,
                position,
                value
            );
        }

        tree[index] = merge(
            tree[index * 2],
            tree[index * 2 + 1]
        );
    }

    function query(index, left, right, ql, qr) {
        if (ql <= left && right <= qr) {
            return tree[index];
        }

        const mid = Math.floor((left + right) / 2);

        if (qr <= mid) {
            return query(
                index * 2,
                left,
                mid,
                ql,
                qr
            );
        }

        if (ql > mid) {
            return query(
                index * 2 + 1,
                mid + 1,
                right,
                ql,
                qr
            );
        }

        const leftNode = query(
            index * 2,
            left,
            mid,
            ql,
            qr
        );

        const rightNode = query(
            index * 2 + 1,
            mid + 1,
            right,
            ql,
            qr
        );

        return merge(leftNode, rightNode);
    }

    build(1, 0, n - 1);

    const answer = [];

    for (const [index, value, start, x] of queries) {

        // Update persists for all future queries
        update(
            1,
            0,
            n - 1,
            index,
            value
        );

        // Query nums[start ... n-1]
        const result = query(
            1,
            0,
            n - 1,
            start,
            n - 1
        );

        answer.push(result.cnt[x]);
    }

    return answer;
};