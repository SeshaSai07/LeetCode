/**
 * @param {number} n
 * @param {number[][]} reservedSeats
 * @return {number}
 */
var maxNumberOfFamilies = function(n, reservedSeats) {
    const rows = new Map();

    // Store reserved seats for each affected row
    for (const [row, seat] of reservedSeats) {
        if (!rows.has(row)) {
            rows.set(row, 0);
        }

        rows.set(row, rows.get(row) | (1 << seat));
    }

    // Rows with no reservations can fit 2 families
    let answer = (n - rows.size) * 2;

    for (const mask of rows.values()) {
        let families = 0;

        // Seats 2,3,4,5
        const left = (1 << 2) | (1 << 3) | (1 << 4) | (1 << 5);

        // Seats 4,5,6,7
        const middle = (1 << 4) | (1 << 5) | (1 << 6) | (1 << 7);

        // Seats 6,7,8,9
        const right = (1 << 6) | (1 << 7) | (1 << 8) | (1 << 9);

        if ((mask & left) === 0) {
            families++;
        }

        if ((mask & right) === 0) {
            families++;
        }

        // If neither left nor right was possible,
        // check whether the middle block is available.
        if (families === 0 && (mask & middle) === 0) {
            families = 1;
        }

        answer += families;
    }

    return answer;
};