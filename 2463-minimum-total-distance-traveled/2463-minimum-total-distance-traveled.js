/**
 * @param {number[]} robot
 * @param {number[][]} factory
 * @return {number}
 */
var minimumTotalDistance = function(robot, factory) 
{
    robot.sort((a, b) => a - b);
    factory.sort((a, b) => a[0] - b[0]);

    const m = robot.length;
    const n = factory.length;

    const memo = new Map();

    function dp(i, j) {
        if (i === m) return 0;
        if (j === n) return Infinity;

        let key = i + "," + j;
        if (memo.has(key)) return memo.get(key);

        // Option 1: skip this factory
        let res = dp(i, j + 1);

        // Option 2: assign robots to this factory
        let [pos, limit] = factory[j];
        let cost = 0;

        for (let k = 0; k < limit && i + k < m; k++) {
            cost += Math.abs(robot[i + k] - pos);
            res = Math.min(res, cost + dp(i + k + 1, j + 1));
        }

        memo.set(key, res);
        return res;
    }

    return dp(0, 0);
    
};