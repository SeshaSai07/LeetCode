/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function(s, target) {
    let count = new Array(26).fill(0);

    for (let ch of s) {
        count[ch.charCodeAt(0) - 97]++;
    }

    let result = [];

    for (let i = 0; i < target.length; i++) {
        let index = target.charCodeAt(i) - 97;

        // Try to keep the same character
        if (count[index] > 0) {
            result.push(target[i]);
            count[index]--;
            continue;
        }

        // Same character is not available.
        // Try a bigger character.
        for (let j = index + 1; j < 26; j++) {
            if (count[j] > 0) {
                result.push(String.fromCharCode(j + 97));
                count[j]--;

                // Put remaining characters in sorted order
                for (let k = 0; k < 26; k++) {
                    while (count[k] > 0) {
                        result.push(String.fromCharCode(k + 97));
                        count[k]--;
                    }
                }

                return result.join("");
            }
        }

        // We cannot make the answer greater here.
        // So go backwards.
        while (result.length > 0) {
            let last = result.pop();
            let lastIndex = last.charCodeAt(0) - 97;

            count[lastIndex]++;

            for (let j = lastIndex + 1; j < 26; j++) {
                if (count[j] > 0) {
                    result.push(String.fromCharCode(j + 97));
                    count[j]--;

                    // Fill remaining characters
                    for (let k = 0; k < 26; k++) {
                        while (count[k] > 0) {
                            result.push(String.fromCharCode(k + 97));
                            count[k]--;
                        }
                    }

                    return result.join("");
                }
            }
        }

        return "";
    }

    // Target was completely matched.
    // We still need to find the next greater permutation.
    while (result.length > 0) {
        let last = result.pop();
        let lastIndex = last.charCodeAt(0) - 97;

        count[lastIndex]++;

        for (let j = lastIndex + 1; j < 26; j++) {
            if (count[j] > 0) {
                result.push(String.fromCharCode(j + 97));
                count[j]--;

                for (let k = 0; k < 26; k++) {
                    while (count[k] > 0) {
                        result.push(String.fromCharCode(k + 97));
                        count[k]--;
                    }
                }

                return result.join("");
            }
        }
    }

    return "";
};