/**
 * @param {number} low
 * @param {number} high
 * @return {number[]}
 */
var sequentialDigits = function(low, high) 
{
    const result = [];

    for (let start = 1; start <= 9; start++) {
        let number = start;

        for (let next = start + 1; next <= 9; next++) {
            number = number * 10 + next;

            if (number >= low && number <= high) {
                result.push(number);
            }
        }
    }
  result.sort((a, b) => a - b);

  return result;  
};