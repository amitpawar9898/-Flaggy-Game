const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let bird = { x: 50, y: 300, vy: 0 };
const gravity = 0.5;
const jump = -10;
let pipes = [];
let score = 0;
let gameOver = false;

function drawBird() {
    ctx.font = '25px Arial';
    ctx.fillText('🐦', bird.x - 5, bird.y + 25);
}

function drawPipes() {
    ctx.fillStyle = 'white';
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, 50, pipe.top);
        ctx.fillRect(pipe.x, pipe.bottom, 50, canvas.height - pipe.bottom);
    });
}

function update() {
    if (gameOver) return;
    bird.vy += gravity;
    bird.y += bird.vy;
    if (bird.y + 20 > canvas.height - 50 || bird.y < 0) gameOver = true;

    pipes.forEach(pipe => {
        pipe.x -= 2;
        if (pipe.x + 50 < 0) {
            pipes.shift();
            score++;
        }
        if (bird.x < pipe.x + 50 && bird.x + 20 > pipe.x && (bird.y < pipe.top || bird.y + 20 > pipe.bottom)) {
            gameOver = true;
        }
    });

    if (pipes.length === 0 || pipes[pipes.length - 1].x < 300) {
        const top = Math.random() * 300 + 50;
        const bottom = top + 150;
        pipes.push({ x: canvas.width, top, bottom });
    }
}

function draw() {
    ctx.fillStyle = 'darkblue';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
    drawPipes();
    drawBird();
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, 10, 30);
    if (gameOver) {
        ctx.fillText('Game Over - Click to Restart', canvas.width / 2 - 100, canvas.height / 2);
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

canvas.addEventListener('click', () => {
    if (gameOver) {
        bird = { x: 50, y: 300, vy: 0 };
        pipes = [];
        score = 0;
        gameOver = false;
    } else {
        bird.vy = jump;
    }
});

gameLoop();