// Global App State
const App = {
    currentLevel: 0,
    
    init() {
        document.getElementById('start-btn').addEventListener('click', () => {
            this.showScreen('level-1');
            Level1.init();
        });

        document.getElementById('l1-next-btn').addEventListener('click', () => {
            this.showScreen('level-2');
            Level2.init();
        });

        document.getElementById('l2-next-btn').addEventListener('click', () => {
            this.showScreen('level-3');
            Level3.init();
        });

        document.getElementById('l3-next-btn').addEventListener('click', () => {
            this.showScreen('victory-screen');
        });

        document.getElementById('restart-btn').addEventListener('click', () => {
            this.showScreen('main-menu');
        });
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(el => {
            el.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
