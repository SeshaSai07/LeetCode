/**
 * @param {string} s
 * @param {string} queryCharacters
 * @param {number[]} queryIndices
 * @return {number[]}
 */
var longestRepeating = function(s, queryCharacters, queryIndices) 
{
    const n = s.length;

    const tree = new Array(4 * n);

    function makeNode(char, length) {
        return {
            leftChar: char,
            rightChar: char,
            prefix: length,
            suffix: length,
            max: length,
            length: length
        };
    }

    function merge(left, right) {
        if (!left) return right;
        if (!right) return left;

        const node = {
            leftChar: left.leftChar,
            rightChar: right.rightChar,
            prefix: left.prefix,
            suffix: right.suffix,
            max: Math.max(left.max, right.max),
            length: left.length + right.length
        };

        // If both sides have the same character,
        // they can be joined.
        if (left.rightChar === right.leftChar) {
            node.max = Math.max(
                node.max,
                left.suffix + right.prefix
            );

            // Entire left part has the same character
            if (left.prefix === left.length) {
                node.prefix = left.length + right.prefix;
            }

            // Entire right part has the same character
            if (right.suffix === right.length) {
                node.suffix = right.length + left.suffix;
            }
        }

        return node;
    }

    function build(index, left, right) {
        if (left === right) {
            tree[index] = makeNode(s[left], 1);
            return;
        }

        const mid = Math.floor((left + right) / 2);

        build(index * 2, left, mid);
        build(index * 2 + 1, mid + 1, right);

        tree[index] = merge(
            tree[index * 2],
            tree[index * 2 + 1]
        );
    }

    function update(index, left, right, position, char) {
        if (left === right) {
            tree[index] = makeNode(char, 1);
            return;
        }

        const mid = Math.floor((left + right) / 2);

        if (position <= mid) {
            update(index * 2, left, mid, position, char);
        } else {
            update(index * 2 + 1, mid + 1, right, position, char);
        }

        tree[index] = merge(
            tree[index * 2],
            tree[index * 2 + 1]
        );
    }

    build(1, 0, n - 1);

    const answer = [];

    for (let i = 0; i < queryIndices.length; i++) {
        update(
            1,
            0,
            n - 1,
            queryIndices[i],
            queryCharacters[i]
        );

        answer.push(tree[1].max);
    }

    return answer;
    
};