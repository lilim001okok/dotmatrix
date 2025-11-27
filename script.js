document.addEventListener('DOMContentLoaded', () => {
    const matrixContainer = document.getElementById('matrix');
    const rows = 8;
    const cols = 8;
    const totalCells = rows * cols;

    // Initialize the grid
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        cell.textContent = '0'; // Initial state text

        cell.addEventListener('click', () => {
            toggleCell(cell);
        });

        matrixContainer.appendChild(cell);
    }

    function toggleCell(cell) {
        const isActive = cell.classList.contains('active');

        if (isActive) {
            cell.classList.remove('active');
            cell.textContent = '0';
        } else {
            cell.classList.add('active');
            cell.textContent = '1';
        }
    }

    const restartBtn = document.getElementById('restart-btn');
    restartBtn.addEventListener('click', () => {
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.classList.remove('active');
            cell.textContent = '0';
        });
    });
});
