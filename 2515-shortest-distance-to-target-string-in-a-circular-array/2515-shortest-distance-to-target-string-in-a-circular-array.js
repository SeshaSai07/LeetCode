/**
 * @param {string[]} words
 * @param {string} target
 * @param {number} startIndex
 * @return {number}
 */
var closestTarget = function(words, target, startIndex) 
{
    let n = words.length;
    let minDist = Infinity;

    for (let i = 0; i < n; i++) {
        if (words[i] === target) {
            let direct = Math.abs(i - startIndex);
            let circular = n - direct;
            minDist = Math.min(minDist, direct, circular);
        }
    }

    return minDist === Infinity ? -1 : minDist;
    
};