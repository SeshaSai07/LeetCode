import java.util.HashMap;
import java.util.Map;

class Solution {
    private static final long MOD = 1_000_000_007L;

    private int n;
    private long[] sum;
    private long[] sumSq;
    private long[] lazy;

    public int sumCounts(int[] nums) {
        n = nums.length;

        sum = new long[4 * n];
        sumSq = new long[4 * n];
        lazy = new long[4 * n];

        Map<Integer, Integer> lastSeen = new HashMap<>();

        long answer = 0;

        for (int right = 0; right < n; right++) {
            int value = nums[right];

            int previous = lastSeen.getOrDefault(value, -1);

            // Increment distinct counts for subarrays
            // starting from previous + 1 through right.
            update(1, 0, n - 1, previous + 1, right);

            lastSeen.put(value, right);

            // Sum of squared distinct counts for all
            // subarrays ending at this position.
            answer = (answer + sumSq[1]) % MOD;
        }

        return (int) answer;
    }

    private void apply(int node, int left, int right, long value) {
        long length = right - left + 1L;

        sumSq[node] = (
            sumSq[node]
            + 2L * value % MOD * sum[node] % MOD
            + value * value % MOD * length % MOD
        ) % MOD;

        sum[node] = (sum[node] + value * length) % MOD;
        lazy[node] = (lazy[node] + value) % MOD;
    }

    private void pushDown(int node, int left, int right) {
        if (lazy[node] == 0 || left == right) {
            return;
        }

        int mid = left + (right - left) / 2;

        apply(node * 2, left, mid, lazy[node]);
        apply(node * 2 + 1, mid + 1, right, lazy[node]);

        lazy[node] = 0;
    }

    private void update(
        int node,
        int left,
        int right,
        int queryLeft,
        int queryRight
    ) {
        if (queryLeft > right || queryRight < left) {
            return;
        }

        if (queryLeft <= left && right <= queryRight) {
            apply(node, left, right, 1);
            return;
        }

        pushDown(node, left, right);

        int mid = left + (right - left) / 2;

        update(node * 2, left, mid, queryLeft, queryRight);
        update(node * 2 + 1, mid + 1, right, queryLeft, queryRight);

        sum[node] = (sum[node * 2] + sum[node * 2 + 1]) % MOD;

        sumSq[node] = (
            sumSq[node * 2] + sumSq[node * 2 + 1]
        ) % MOD;
    }
}