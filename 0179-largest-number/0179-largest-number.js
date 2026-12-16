/**
 * @param {number[]} nums
 * @return {string}
 */
var largestNumber = function(nums) 
{
    const parts = nums.map(String);

    parts.sort((a , b) => {
        const orderAB =  a + b;
        const orderBA =  b + a;

        if (orderAB === orderBA) return 0;
        return orderAB > orderBA  ? -1 : 1;

    });

    if (parts[0] === "0") {
        return "0";
    }

    return parts.join("");
};