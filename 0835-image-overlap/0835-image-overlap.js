/**
 * @param {number[][]} img1
 * @param {number[][]} img2
 * @return {number}
 */
var largestOverlap = function(img1, img2) {
    const n = img1.length;

    const count = new Map();
    let answer = 0;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {

            if (img1[i][j] === 0) continue;

            for (let x = 0; x < n; x++) {
                for (let y = 0; y < n; y++) {

                    if (img2[x][y] === 0) continue;

                    // Translation required to align
                    const dx = i - x;
                    const dy = j - y;

                    // Convert pair into a unique string key
                    const key = `${dx},${dy}`;

                    const current = (count.get(key) || 0) + 1;

                    count.set(key, current);

                    answer = Math.max(answer, current);
                }
            }
        }
    }

    return answer;
};