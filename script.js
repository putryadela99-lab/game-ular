const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const restartButton = document.getElementById('restartButton');

const gridSize = 20; // Ukuran satu kotak
const tileCount = canvas.width / gridSize;

let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0; // Kecepatan sumbu X
let dy = 0; // Kecepatan sumbu Y

function resetGame() {
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    generateFood();
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
}

function drawGame() {
    // Bersihkan canvas
    ctx.fillStyle = '#333';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    // Gambar ular
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

function updateGame() {
    // Pindah kepala ular
    const newHead = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Deteksi tabrakan dengan tembok
    if (newHead.x < 0 || newHead.x >= tileCount || newHead.y < 0 || newHead.y >= tileCount) {
        resetGame(); // Panggil reset jika menabrak tembok
        return;
    }

    // Deteksi tabrakan dengan diri sendiri
    for (let i = 1; i < snake.length; i++) {
        if (newHead.x === snake[i].x && newHead.y === snake[i].y) {
            resetGame();
            return;
        }
    }

    // Tambah kepala baru
    snake.unshift(newHead);

    // Cek jika makan
    if (newHead.x === food.x && newHead.y === food.y) {
        generateFood();
    } else {
        snake.pop(); // Hapus ekor jika tidak makan
    }
}

document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (dy !== 1) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
            if (dy !== -1) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
    }
});

restartButton.addEventListener('click', resetGame);

// Main game loop
setInterval(() => {
    updateGame();
    drawGame();
}, 100);

// Inisialisasi awal
resetGame();