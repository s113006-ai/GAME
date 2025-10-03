const puzzleContainer = document.getElementById('puzzle-container');
const shuffleButton = document.getElementById('shuffle-button');
const winMessage = document.getElementById('win-message');

const TILE_COUNT = 16;
const GRID_SIZE = 4;

// Store tiles as objects with position and element
let tiles = [];
let emptyTile = {};

function createTile(number) {
    const tile = document.createElement('div');
    tile.classList.add('puzzle-tile');
    
    const row = Math.floor((number - 1) / GRID_SIZE);
    const col = (number - 1) % GRID_SIZE;

    const tileData = {
        element: tile,
        number: number,
        row: row,
        col: col,
    };

    if (number === TILE_COUNT) {
        tile.classList.add('empty');
        emptyTile = tileData;
    } else {
        tile.textContent = number;
    }

    tile.addEventListener('click', () => onTileClick(tileData));
    puzzleContainer.appendChild(tile);
    return tileData;
}

function onTileClick(tileData) {
    const isAdjacent = (Math.abs(tileData.row - emptyTile.row) === 1 && tileData.col === emptyTile.col) ||
                       (Math.abs(tileData.col - emptyTile.col) === 1 && tileData.row === emptyTile.row);

    if (isAdjacent) {
        // Swap positions with the empty tile
        const tempRow = tileData.row;
        const tempCol = tileData.col;
        tileData.row = emptyTile.row;
        tileData.col = emptyTile.col;
        emptyTile.row = tempRow;
        emptyTile.col = tempCol;

        renderBoard();
        checkWin();
    }
}

function renderBoard() {
    tiles.forEach(tileData => {
        const TILE_SIZE = 100; // from CSS
        const GAP_SIZE = 5; // from CSS
        tileData.element.style.left = `${tileData.col * (TILE_SIZE + GAP_SIZE) + GAP_SIZE}px`;
        tileData.element.style.top = `${tileData.row * (TILE_SIZE + GAP_SIZE) + GAP_SIZE}px`;
    });
}

function shuffle() {
    winMessage.classList.add('hidden');
    
    // A better shuffle: perform random moves from a solved state
    let shuffleCount = 100;
    for (let i = 0; i < shuffleCount; i++) {
        const neighbors = [];
        const { row, col } = emptyTile;
        
        if (row > 0) neighbors.push(tiles.find(t => t.row === row - 1 && t.col === col));
        if (row < GRID_SIZE - 1) neighbors.push(tiles.find(t => t.row === row + 1 && t.col === col));
        if (col > 0) neighbors.push(tiles.find(t => t.row === row && t.col === col - 1));
        if (col < GRID_SIZE - 1) neighbors.push(tiles.find(t => t.row === row && t.col === col + 1));

        const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
        
        // Swap positions with the chosen neighbor
        const tempRow = randomNeighbor.row;
        const tempCol = randomNeighbor.col;
        randomNeighbor.row = emptyTile.row;
        randomNeighbor.col = emptyTile.col;
        emptyTile.row = tempRow;
        emptyTile.col = tempCol;
    }

    renderBoard();
}

function checkWin() {
    for (let i = 0; i < tiles.length; i++) {
        const tileData = tiles[i];
        const expectedPosition = tileData.number - 1;
        const currentPosition = tileData.row * GRID_SIZE + tileData.col;
        if (expectedPosition !== currentPosition) {
            return; // Not won yet
        }
    }
    winMessage.style.display = 'block'; // Make it visible before transition
    setTimeout(() => winMessage.classList.remove('hidden'), 10); // Allow display change to render
}

function init() {
    puzzleContainer.innerHTML = '';
    tiles = [];
    for (let i = 1; i <= TILE_COUNT; i++) {
        tiles.push(createTile(i));
    }
    shuffle();
}

shuffleButton.addEventListener('click', shuffle);

// Initial setup
init();
