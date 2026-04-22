const Level1 = {
    colors: ['c-cyan', 'c-purple', 'c-green', 'c-pink'],
    targetPattern: [],
    currentPattern: [],

    init() {
        this.generateTarget();
        this.renderTarget();
        this.renderBoard();
        document.getElementById('l1-next-btn').classList.add('hidden');
    },

    generateTarget() {
        this.targetPattern = [];
        for (let i = 0; i < 9; i++) {
            const randomColor = this.colors[Math.floor(Math.random() * this.colors.length)];
            this.targetPattern.push(randomColor);
            this.currentPattern.push(this.colors[0]); // Initial all cyan
        }
    },

    renderTarget() {
        const board = document.getElementById('l1-target');
        board.innerHTML = '';
        this.targetPattern.forEach(color => {
            const tile = document.createElement('div');
            tile.className = `tile ${color}`;
            board.appendChild(tile);
        });
    },

    renderBoard() {
        const board = document.getElementById('l1-board');
        board.innerHTML = '';
        this.currentPattern.forEach((color, index) => {
            const tile = document.createElement('div');
            tile.className = `tile ${color}`;
            tile.addEventListener('click', () => this.cycleColor(index));
            board.appendChild(tile);
        });
    },

    cycleColor(index) {
        const currentColor = this.currentPattern[index];
        const nextColorIndex = (this.colors.indexOf(currentColor) + 1) % this.colors.length;
        this.currentPattern[index] = this.colors[nextColorIndex];
        this.renderBoard();
        this.checkWin();
    },

    checkWin() {
        const isWin = this.currentPattern.every((col, i) => col === this.targetPattern[i]);
        if (isWin) {
            document.getElementById('l1-next-btn').classList.remove('hidden');
        } else {
            document.getElementById('l1-next-btn').classList.add('hidden');
        }
    }
};
