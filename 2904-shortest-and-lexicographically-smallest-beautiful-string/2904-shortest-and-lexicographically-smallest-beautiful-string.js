/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var shortestBeautifulSubstring = function(s, k) {
    let ones = [];

    // Store the positions of all 1s
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '1') {
            ones.push(i);
        }
    }

    // Not enough 1s
    if (ones.length < k) {
        return "";
    }

    let answer = "";

    // Try every group of k consecutive 1s
    for (let i = 0; i + k - 1 < ones.length; i++) {
        let start = ones[i];
        let end = ones[i + k - 1];

        let current = s.slice(start, end + 1);

        // Choose shorter string
        if (answer === "" || current.length < answer.length) {
            answer = current;
        }
        // If same length, choose lexicographically smaller
        else if (current.length === answer.length && current < answer) {
            answer = current;
        }
    }

    return answer;
};