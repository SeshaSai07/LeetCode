/**
 * @param {string} word1
 * @param {string} word2
 * @return {number[]}
 */
var validSequence = function(word1, word2) 
{
    const n = word1.length;
    const m = word2.length;

    // last[j] = the last position in word1
    // where word2[j] can be matched exactly.
    const last = new Array(m).fill(-1);

    let i = n - 1;
    let j = m - 1;

    while (i >= 0 && j >= 0) {
        if (word1[i] === word2[j]) {
            last[j] = i;
            j--;
        }
        i--;
    }

    const ans = [];
    let usedChange = false;

    j = 0;

    for (i = 0; i < n && j < m; i++) {
        // Exact match
        if (word1[i] === word2[j]) {
            ans.push(i);
            j++;
        }

        // Use our one allowed change
        else if (
            !usedChange &&
            (j === m - 1 || i < last[j + 1])
        ) {
            ans.push(i);
            usedChange = true;
            j++;
        }
    }

    // Could not build a sequence of length word2.length
    if (j !== m) {
        return [];
    }

    return ans;
    
};