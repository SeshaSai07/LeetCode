/**
 * @param {string} s
 * @return {string}
 */
var reverseOnlyLetters = function(s) 
{
    const arr = s.split('');

    let start = 0;
    let end = arr.length - 1;

    const isLetter = ch => /^[a-zA-Z]$/.test(ch);

    while (start < end) {
        if (!isLetter(arr[start])) {
            start++;
            continue;
        }

        if (!isLetter(arr[end])) {
            end--;
            continue;
        }

        [arr[start] , arr[end]] = [arr[end], arr[start]];

        start++;
        end--;
    }

    return arr.join("");
};