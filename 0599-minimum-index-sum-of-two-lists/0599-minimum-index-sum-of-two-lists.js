/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @return {string[]}
 */
var findRestaurant = function(list1, list2) 
{
    const map = new Map();

    for (let index = 0; index < list1.length; index++) {
        map.set(list1[index], index);
    }
    
    let minSum = Infinity;
    let result = [];

    for (let j = 0; j < list2.length; j++) {
        if (map.has(list2[j])) {
            const i = map.get(list2[j]);
            const sum = i + j;

            if (sum < minSum) {
                minSum = sum;
                result = [list2[j]];
            } else if (sum === minSum) {
                result.push(list2[j]);
            }
        }
    }
return result;
};