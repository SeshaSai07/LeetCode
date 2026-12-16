/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function(s) 
{
    let arr = s.split("");
    let vowels = "aeiouAEIOU";

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        if (vowels.includes(arr[left]) === false) {
            left++;
            continue;
        }

        if (vowels.includes(arr[right]) === false) {
            right--;
            continue;
        }

        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }
    return arr.join("");
};