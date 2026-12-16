/**
 * @param {number} mountainHeight
 * @param {number[]} workerTimes
 * @return {number}
 */
var minNumberOfSeconds = function(mountainHeight, workerTimes) 
{
    const canFinish = (time) => {
        let total = 0;

        for (let t of workerTimes) {
            let x = Math.floor((Math.sqrt(1 + (8 * time) / t) - 1) / 2);
            total += x;
            if (total >= mountainHeight) return true;
        }

        return false;
    };

    let left = 0;
    let right = 1e18;
    let ans = right;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (canFinish(mid)) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return ans;
    
};