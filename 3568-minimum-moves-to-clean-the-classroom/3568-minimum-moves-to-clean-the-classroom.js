var minMoves = function(classroom, energy) {
    const m = classroom.length;
    const n = classroom[0].length;

    let startRow = 0;
    let startCol = 0;

    const litterIndex = Array.from(
        { length: m },
        () => Array(n).fill(-1)
    );

    let litterCount = 0;

    // Find start and assign an index to every litter
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (classroom[i][j] === 'S') {
                startRow = i;
                startCol = j;
            }

            if (classroom[i][j] === 'L') {
                litterIndex[i][j] = litterCount;
                litterCount++;
            }
        }
    }

    if (litterCount === 0) {
        return 0;
    }

    const targetMask = (1 << litterCount) - 1;

    // Queue
    const queue = [];
    let front = 0;

    queue.push([
        startRow,
        startCol,
        energy,
        0,
        0
    ]);

    /*
    bestEnergy stores the maximum energy
    seen for (row, col, mask)
    */
    const bestEnergy = new Map();

    const startKey = 0 * (m * n) + startRow * n + startCol;
    bestEnergy.set(startKey, energy);

    const directions = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
    ];

    while (front < queue.length) {
        const [
            row,
            col,
            currentEnergy,
            mask,
            moves
        ] = queue[front++];

        if (mask === targetMask) {
            return moves;
        }

        for (const [dr, dc] of directions) {
            const newRow = row + dr;
            const newCol = col + dc;

            // Check boundaries
            if (
                newRow < 0 ||
                newRow >= m ||
                newCol < 0 ||
                newCol >= n
            ) {
                continue;
            }

            // Cannot pass obstacle
            if (classroom[newRow][newCol] === 'X') {
                continue;
            }

            // Moving costs energy
            let newEnergy = currentEnergy - 1;

            if (newEnergy < 0) {
                continue;
            }

            // Reset energy
            if (classroom[newRow][newCol] === 'R') {
                newEnergy = energy;
            }

            let newMask = mask;

            // Collect litter
            if (litterIndex[newRow][newCol] !== -1) {
                const index = litterIndex[newRow][newCol];

                newMask =
                    newMask | (1 << index);
            }

            /*
            Encode (mask, row, col) into one number.

            position = row * n + col
            */
            const position = newRow * n + newCol;

            const key =
                newMask * (m * n) + position;

            /*
            If we already reached this exact
            position and mask with more energy,
            this state is useless.
            */
            if (
                bestEnergy.has(key) &&
                bestEnergy.get(key) >= newEnergy
            ) {
                continue;
            }

            bestEnergy.set(key, newEnergy);

            queue.push([
                newRow,
                newCol,
                newEnergy,
                newMask,
                moves + 1
            ]);
        }
    }

    return -1;
};