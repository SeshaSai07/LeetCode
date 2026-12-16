/**
 * @param {number[]} positions
 * @param {number[]} healths
 * @param {string} directions
 * @return {number[]}
 */
var survivedRobotsHealths = function(positions, healths, directions) 
{
    let n = positions.length;

    // Step 1: combine data
    let robots = [];
    for (let i = 0; i < n; i++) {
        robots.push([positions[i], healths[i], directions[i], i]);
    }

    // Step 2: sort by position
    robots.sort((a, b) => a[0] - b[0]);

    let stack = []; // will store indices of robots array

    for (let i = 0; i < n; i++) {
        let [pos, health, dir, idx] = robots[i];

        if (dir === 'R') {
            stack.push(i);
        } else {
            // dir === 'L'
            while (stack.length > 0 && robots[i][1] > 0) {
                let j = stack[stack.length - 1];

                if (robots[j][1] < robots[i][1]) {
                    // R dies
                    stack.pop();
                    robots[i][1] -= 1;
                    robots[j][1] = 0;
                } else if (robots[j][1] > robots[i][1]) {
                    // L dies
                    robots[j][1] -= 1;
                    robots[i][1] = 0;
                    break;
                } else {
                    // both die
                    robots[j][1] = 0;
                    robots[i][1] = 0;
                    stack.pop();
                    break;
                }
            }
        }
    }

    // Step 3: collect survivors in original order
    let result = new Array(n).fill(0);

    for (let r of robots) {
        let [pos, health, dir, idx] = r;
        if (health > 0) {
            result[idx] = health;
        }
    }

    return result.filter(x => x > 0);
    
};