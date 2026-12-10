// Initialize game
const game = new GameModel();
const joystick = new JoystickController();
const keyboard = new KeyboardController();

// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const completionMessage = document.getElementById('completionMessage');
const resetButton = document.getElementById('resetButton');

// Game loop
let lastTime = performance.now();
const targetFPS = 60;
const frameInterval = 1000 / targetFPS;

function resizeCanvas() {
    const container = document.querySelector('.game-container');
    const maxWidth = Math.min(window.innerWidth - 40, 600);
    const maxHeight = Math.min(window.innerHeight - 300, 600);
    const size = Math.min(maxWidth, maxHeight);
    
    canvas.width = size;
    canvas.height = size;
    
    game.configureBoard({ width: size, height: size });
}

function combineMovementVectors() {
    const joystickMagnitude = Math.hypot(
        joystick.movementVector.x,
        joystick.movementVector.y
    );
    const keyboardMagnitude = Math.hypot(
        keyboard.movementVector.x,
        keyboard.movementVector.y
    );
    
    // Use the strongest input
    if (keyboardMagnitude > joystickMagnitude) {
        return keyboard.movementVector;
    } else {
        return joystick.movementVector;
    }
}

function drawBall(ball) {
    const isActive = ball.number === game.nextNumber;
    
    // Ball circle
    ctx.beginPath();
    ctx.arc(ball.position.x, ball.position.y, game.ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = isActive ? '#ff9500' : 'rgba(0, 122, 255, 0.45)';
    ctx.fill();
    
    // White border
    ctx.beginPath();
    ctx.arc(ball.position.x, ball.position.y, game.ballRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Number
    ctx.fillStyle = 'white';
    ctx.font = 'bold 20px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ball.number, ball.position.x, ball.position.y);
}

function drawTailSegment(segment) {
    // Segment circle
    ctx.beginPath();
    ctx.arc(segment.position.x, segment.position.y, game.ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(52, 199, 89, 0.72)';
    ctx.fill();
    
    // White border
    ctx.beginPath();
    ctx.arc(segment.position.x, segment.position.y, game.ballRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Number
    ctx.fillStyle = 'white';
    ctx.font = 'bold 18px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(segment.number, segment.position.x, segment.position.y);
}

function drawSnake() {
    // Snake circle with gradient
    const gradient = ctx.createRadialGradient(
        game.snakePosition.x - game.snakeRadius,
        game.snakePosition.y - game.snakeRadius,
        4,
        game.snakePosition.x,
        game.snakePosition.y,
        game.snakeRadius * 2
    );
    gradient.addColorStop(0, '#34c759');
    gradient.addColorStop(1, '#30d158');
    
    ctx.beginPath();
    ctx.arc(game.snakePosition.x, game.snakePosition.y, game.snakeRadius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // White border
    ctx.beginPath();
    ctx.arc(game.snakePosition.x, game.snakePosition.y, game.snakeRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function render() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw tail segments
    game.tailSegments.forEach(drawTailSegment);
    
    // Draw balls
    game.balls.forEach(ball => {
        if (!ball.isCollected) {
            drawBall(ball);
        }
    });
    
    // Draw snake
    drawSnake();
}

function gameLoop(currentTime) {
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;
    
    const movementVector = combineMovementVectors();
    game.update(movementVector, deltaTime);
    
    render();
    
    // Update completion message
    if (game.isComplete) {
        completionMessage.classList.remove('hidden');
    } else {
        completionMessage.classList.add('hidden');
    }
    
    requestAnimationFrame(gameLoop);
}

function resetGame() {
    game.reset();
    completionMessage.classList.add('hidden');
}

// Initialize
window.addEventListener('resize', resizeCanvas);
resetButton.addEventListener('click', resetGame);

// Start
resizeCanvas();
joystick.init('joystick');
keyboard.init();
requestAnimationFrame(gameLoop);
