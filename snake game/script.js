const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gameOverElement = document.getElementById('game-over');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let score = 0;
let dx = 0;
let dy = 0;
let snake = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 }
];
let food = { x: 5, y: 5 };
let gameRunning = true;

// --- Image Assets (Embedded SVGs for reliability) ---
const snakeHeadImg = new Image();
snakeHeadImg.src = 'data:image/svg+xml;base64,' + btoa(`
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
    <circle cx="10" cy="10" r="9" fill="#2e7d32" stroke="#1b3022" stroke-width="1"/>
    <circle cx="6" cy="7" r="2" fill="white"/>
    <circle cx="14" cy="7" r="2" fill="white"/>
    <circle cx="6" cy="7" r="1" fill="black"/>
    <circle cx="14" cy="7" r="1" fill="black"/>
    <path d="M7 14 Q10 17 13 14" stroke="#ff5252" stroke-width="1" fill="none"/>
</svg>`);

const snakeBodyImg = new Image();
snakeBodyImg.src = 'data:image/svg+xml;base64,' + btoa(`
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
    <rect x="1" y="1" width="18" height="18" rx="4" fill="#4caf50" stroke="#2e7d32" stroke-width="1"/>
    <circle cx="10" cy="10" r="3" fill="#81c784" opacity="0.5"/>
</svg>`);

const foodImg = new Image();
foodImg.src = 'data:image/svg+xml;base64,' + btoa(`
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
    <circle cx="10" cy="11" r="7" fill="#d32f2f"/>
    <path d="M10 4 L12 2" stroke="#5d4037" stroke-width="2"/>
    <path d="M10 4 Q13 3 14 5" stroke="#4caf50" stroke-width="2" fill="none"/>
</svg>`);

// Handle movement
document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            if (dy !== 1) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            if (dy !== -1) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
    }
});

function drawGame() {
    if (!gameRunning) return;

    moveSnake();
    if (checkGameOver()) {
        endGame();
        return;
    }

    clearCanvas();
    drawFood();
    drawSnake();
    
    setTimeout(drawGame, 100);
}

function clearCanvas() {
    ctx.fillStyle = '#1b3022'; // Jungle Green
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Subtle Grid
    ctx.strokeStyle = '#243b2b';
    ctx.lineWidth = 0.5;
    for(let i=0; i<=tileCount; i++) {
        ctx.beginPath(); ctx.moveTo(i*gridSize, 0); ctx.lineTo(i*gridSize, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i*gridSize); ctx.lineTo(canvas.width, i*gridSize); ctx.stroke();
    }
}

function drawSnake() {
    snake.forEach((part, index) => {
        const img = index === 0 ? snakeHeadImg : snakeBodyImg;
        
        // Rotate head based on direction
        if (index === 0 && (dx !== 0 || dy !== 0)) {
            ctx.save();
            ctx.translate(part.x * gridSize + gridSize/2, part.y * gridSize + gridSize/2);
            let angle = 0;
            if (dx === 1) angle = Math.PI / 2;
            if (dx === -1) angle = -Math.PI / 2;
            if (dy === 1) angle = Math.PI;
            if (dy === -1) angle = 0;
            ctx.rotate(angle);
            ctx.drawImage(img, -gridSize/2, -gridSize/2, gridSize, gridSize);
            ctx.restore();
        } else {
            ctx.drawImage(img, part.x * gridSize, part.y * gridSize, gridSize, gridSize);
        }
    });
}

function moveSnake() {
    if (dx === 0 && dy === 0) return;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.innerText = `Score: ${score}`;
        createFood();
    } else {
        snake.pop();
    }
}

function createFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    snake.forEach(part => {
        if (part.x === food.x && part.y === food.y) createFood();
    });
}

function drawFood() {
    ctx.drawImage(foodImg, food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function checkGameOver() {
    const head = snake[0];
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) return true;
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) return true;
    }
    return false;
}

function endGame() {
    gameRunning = false;
    gameOverElement.classList.remove('hidden');
}

function resetGame() {
    score = 0;
    scoreElement.innerText = `Score: ${score}`;
    dx = 0; dy = 0;
    snake = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
    createFood();
    gameRunning = true;
    gameOverElement.classList.add('hidden');
    drawGame();
}

createFood();
drawGame();
