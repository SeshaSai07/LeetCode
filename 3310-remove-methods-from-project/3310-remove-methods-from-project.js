/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} invocations
 * @return {number[]}
 */
var remainingMethods = function(n, k, invocations) 
{
    const graph = Array.from({ length: n }, () => []);

    for (const [u, v] of invocations) {
        graph[u].push(v);
    }

    // Find suspicious methods using DFS
    const suspicious = new Array(n).fill(false);

    function dfs(node) {
        if (suspicious[node]) return;
        suspicious[node] = true;

        for (const next of graph[node]) {
            dfs(next);
        }
    }

    dfs(k);

    // Check if any outside method calls a suspicious one
    for (const [u, v] of invocations) {
        if (!suspicious[u] && suspicious[v]) {
            // Cannot remove, return all methods
            const ans = [];
            for (let i = 0; i < n; i++) {
                ans.push(i);
            }
            return ans;
        }
    }

    // Return remaining methods
    const ans = [];
    for (let i = 0; i < n; i++) {
        if (!suspicious[i]) {
            ans.push(i);
        }
    }

    return ans;
    
};