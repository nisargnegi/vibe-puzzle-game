const Level2 = {
    sequence: [],
    playerSequence: [],
    round: 1,
    maxRounds: 5,
    isPlayingSequence: false,

    init() {
        this.sequence = [];
        this.playerSequence = [];
        this.round = 1;
        this.isPlayingSequence = false;
        document.getElementById('l2-next-btn').classList.add('hidden');
        this.updateStatus();
        this.renderBoard();
        this.startRound();
    },

    startRound() {
        this.playerSequence = [];
        this.sequence.push(Math.floor(Math.random() * 16));
        this.updateStatus();
        setTimeout(() => this.playSequence(), 1000);
    },

    updateStatus() {
        document.getElementById('l2-status').textContent = `Round: ${this.round}/${this.maxRounds}`;
    },

    renderBoard() {
        const board = document.getElementById('l2-board');
        board.innerHTML = '';
        for (let i = 0; i < 16; i++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.id = `l2-tile-${i}`;
            tile.addEventListener('click', () => this.handleTileClick(i));
            board.appendChild(tile);
        }
    },

    async playSequence() {
        this.isPlayingSequence = true;
        for (let i = 0; i < this.sequence.length; i++) {
            await this.flashTile(this.sequence[i]);
        }
        this.isPlayingSequence = false;
    },

    flashTile(index) {
        return new Promise(resolve => {
            const tile = document.getElementById(`l2-tile-${index}`);
            tile.classList.add('flash');
            setTimeout(() => {
                tile.classList.remove('flash');
                setTimeout(resolve, 300); // Wait between flashes
            }, 500); // Flash duration
        });
    },

    handleTileClick(index) {
        if (this.isPlayingSequence) return;

        this.playerSequence.push(index);
        this.flashTile(index);
        this.checkPlayerInput();
    },

    checkPlayerInput() {
        const currentMoveIndex = this.playerSequence.length - 1;
        
        if (this.playerSequence[currentMoveIndex] !== this.sequence[currentMoveIndex]) {
            // Wrong move
            this.handleWrongMove();
            return;
        }

        if (this.playerSequence.length === this.sequence.length) {
            // Round completed
            if (this.round === this.maxRounds) {
                // Game won
                document.getElementById('l2-status').textContent = 'Sequence Memory Complete!';
                document.getElementById('l2-next-btn').classList.remove('hidden');
            } else {
                this.round++;
                this.startRound();
            }
        }
    },

    handleWrongMove() {
        document.getElementById('l2-status').textContent = 'Wrong sequence! Restarting...';
        document.getElementById('l2-board').classList.add('shake');
        setTimeout(() => {
            document.getElementById('l2-board').classList.remove('shake');
            this.init(); // Restart game
        }, 1500);
    }
};
