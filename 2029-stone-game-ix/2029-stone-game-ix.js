/**
 * @param {number[]} stones
 * @return {boolean}
 */
var stoneGameIX = function(stones) {
    let count = [0, 0, 0];

    for (let stone of stones) {
        count[stone % 3]++;
    }

    function check(cnt) {
        // Alice chooses a remainder-1 stone first
        if (cnt[1] === 0) {
            return false;
        }

        cnt[1]--;

        // Number of moves we can make using 1 and 2
        let moves = 1 + Math.min(cnt[1], cnt[2]) * 2;

        // If there are extra remainder-1 stones,
        // one more move can be made.
        if (cnt[1] > cnt[2]) {
            cnt[1]--;
            moves++;
        }

        // Remainder-0 stones only change whose turn it is.
        moves += cnt[0];

        return moves % 2 === 1 && cnt[1] !== cnt[2];
    }

    // Try Alice taking remainder 1 first
    let option1 = check([count[0], count[1], count[2]]);

    // Try Alice taking remainder 2 first
    let option2 = check([count[0], count[2], count[1]]);

    return option1 || option2;
};