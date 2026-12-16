/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) 
{
    const map = new Map();

    let count = 0;

    for (let i = 0; i < jewels.length; i++) {
        map.set(jewels.charAt(i), true);
    }

    for (let j = 0; j < stones.length; j++) {
        let ch = stones.charAt(j);

        if (map.has(ch)) {
            count++;
        } 
    }

    return count;
    
};