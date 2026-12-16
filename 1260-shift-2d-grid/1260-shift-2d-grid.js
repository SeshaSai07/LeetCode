/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
var shiftGrid = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;

    const total = m * n;
    k = k % total;

    const result = Array.from(
        { length: m },
        () => new Array(n)
    );

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            // Current position in 1D
            const currentIndex = i * n + j;

            // New position after k shifts
            const newIndex = (currentIndex + k) % total;

            // Convert back to 2D coordinates
            const newRow = Math.floor(newIndex / n);
            const newCol = newIndex % n;

            result[newRow][newCol] = grid[i][j];
        }
    }

    return result;
};