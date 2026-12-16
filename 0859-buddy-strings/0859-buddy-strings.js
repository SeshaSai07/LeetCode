/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
var buddyStrings = function(s, goal) 
{
    if (s.length !== goal.length) {
        return false;
    } 
    
    const diff = [];

    for (let i = 0; i < s.length; i++) {
        if (s[i] !== goal[i]) {
            diff.push(i);
        }
    }
    
    if (diff.length === 1 || diff.length > 2) {
        return false;
    }

    if (diff.length === 2) {
        const i = diff[0];
        const j = diff[1];

        return (s[i] === goal[j] && s[j] === goal[i]);
    }

    const map = new Map();

    for (const ch of s) {
        map.set(ch, (map.get(ch) || 0) + 1);

        if (map.get(ch) >= 2) {
            return true;
        }
    }
    return false;
};