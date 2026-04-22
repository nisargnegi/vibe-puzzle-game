const Level3 = {
    tiles: [],
    size: 5,
    moves: 0,
    emptyIndex: 24, // Last tile is empty initially

    init() {
        this.moves = 0;
        this.updateStatus();
        this.initTiles();
        this.shuffleTiles();
        this.renderBoard();
        document.getElementById('l3-next-btn').classList.add('hidden');
    },

    initTiles() {
        this.tiles = Array.from({ length: this.size * this.size }, (_, i) => i + 1);
        this.tiles[this.tiles.length - 1] = null; // Last one is empty
        this.emptyIndex = 24;
    },

    shuffleTiles() {
        // Random moves to ensure the puzzle is solvable
        for (let i = 0; i < 200; i++) {
            const neighbors = this.getNeighbors(this.emptyIndex);
            const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
            this.swap(randomNeighbor, this.emptyIndex);
            this.emptyIndex = randomNeighbor;
        }
    },

    getNeighbors(index) {
        const neighbors = [];
        const row = Math.floor(index / this.size);
        const col = index % this.size;

        if (row > 0) neighbors.push(index - this.size); // top
        if (row < this.size - 1) neighbors.push(index + this.size); // bottom
        if (col > 0) neighbors.push(index - 1); // left
        if (col < this.size - 1) neighbors.push(index + 1); // right

        return neighbors;
    },

    swap(i, j) {
        const temp = this.tiles[i];
        this.tiles[i] = this.tiles[j];
        this.tiles[j] = temp;
    },

    renderBoard() {
        const board = document.getElementById('l3-board');
        board.innerHTML = '';
        this.tiles.forEach((tileValue, index) => {
            const tile = document.createElement('div');
            tile.className = 'tile';
            if (tileValue === null) {
                tile.classList.add('empty');
            } else {
                tile.textContent = tileValue;
                tile.addEventListener('click', () => this.handleTileClick(index));
            }
            board.appendChild(tile);
        });
    },

    handleTileClick(index) {
        const neighbors = this.getNeighbors(this.emptyIndex);
        if (neighbors.includes(index)) {
            this.swap(index, this.emptyIndex);
            this.emptyIndex = index;
            this.moves++;
            this.updateStatus();
            this.renderBoard();
            this.checkWin();
        }
    },

    updateStatus() {
        document.getElementById('l3-status').textContent = `Moves: ${this.moves}`;
    },

    checkWin() {
        let isWin = true;
        for (let i = 0; i < this.tiles.length - 1; i++) {
            if (this.tiles[i] !== i + 1) {
                isWin = false;
                break;
            }
        }
        
        if (isWin) {
            document.getElementById('l3-status').textContent = 'Puzzle Solved!';
            document.getElementById('l3-next-btn').classList.remove('hidden');
        }
    }
};
