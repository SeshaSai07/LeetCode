/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var solveQueries = function(nums, queries) 
{
     const n = nums.length;
    
    // Step 1: Map value -> indices
    const map = new Map();
    for (let i = 0; i < n; i++) {
        if (!map.has(nums[i])) map.set(nums[i], []);
        map.get(nums[i]).push(i);
    }
    
    const res = [];
    
    for (let q of queries) {
        const val = nums[q];
        const indices = map.get(val);
        
        // If only one occurrence
        if (indices.length === 1) {
            res.push(-1);
            continue;
        }
        
        // Binary search to find position
        let left = 0, right = indices.length - 1;
        let pos = 0;
        
        while (left <= right) {
            let mid = Math.floor((left + right) / 2);
            if (indices[mid] === q) {
                pos = mid;
                break;
            } else if (indices[mid] < q) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        // Neighbors (circular in indices list)
        let prev = indices[(pos - 1 + indices.length) % indices.length];
        let next = indices[(pos + 1) % indices.length];
        
        // Compute circular distances
        const distPrev = Math.min(
            Math.abs(q - prev),
            n - Math.abs(q - prev)
        );
        
        const distNext = Math.min(
            Math.abs(q - next),
            n - Math.abs(q - next)
        );
        
        res.push(Math.min(distPrev, distNext));
    }
    
    return res;
    
};