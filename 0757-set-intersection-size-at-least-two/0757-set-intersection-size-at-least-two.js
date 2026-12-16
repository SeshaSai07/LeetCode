/**
 * @param {number[][]} intervals
 * @return {number}
 */
var intersectionSizeTwo = function(intervals) 
{
      // Step 1: Sort
    intervals.sort((a, b) => {
        if (a[1] === b[1]) return b[0] - a[0];
        return a[1] - b[1];
    });
    
    const picked = [];
    
    for (let [start, end] of intervals) {
        // Count how many picked numbers are in this interval
        let count = 0;
        
        for (let i = picked.length - 1; i >= 0; i--) {
            if (picked[i] < start) break;
            if (picked[i] <= end) count++;
        }
        
        // Case 1: already satisfied
        if (count >= 2) continue;
        
        // Case 2: need 2 numbers
        if (count === 0) {
            picked.push(end - 1);
            picked.push(end);
        } 
        // Case 3: need 1 more
        else if (count === 1) {
            picked.push(end);
        }
    }
    
    return picked.length;
    
};