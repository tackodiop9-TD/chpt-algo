function dot(v1, v2, size, result) {
    result.ps = 0;
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            // faire le calcul si les indices concordent (diagonales)
            if (i === j) {
                result += v1[i] * v2[j];
            }
        }
    }
}

// endprocedure dot

const vectorpairs = [
    //paire 1: orthogonanales vector (perpendicular in 2D)
    { v1: [1, 0, 5], v2: [0, 1, 0] },
    //paire 2:orthogonal vectors (perpendicular in 3D)
    { v1: [1, 0, 0], v2: [0, 1, 0] },
    //paire 3: non-orthogonal vectors
    { v1: [1, 2, 3], v2: [4, 5, 6] },
    //paire 4: orthogonal vectors
    { v1: [3, -4], v2: [4, 3] },
    //paire 5: orthogonal vectors in 4D
    { v1: [1, 2, -1, 0], v2: [2, -1, 0, 0] }
];


// test the dot function with the vector pairs
vectorpairs.forEach((pair, index) => {
    const result = { ps: 0 };
    const size = Math.min(pair.v1.length, pair.v2.length);
    dot(pair.v1, pair.v2, size, result);
    console.log(`Dot product of pair ${index + 1}: ${result.ps}`);
});

