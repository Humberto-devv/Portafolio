const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');
        const scoreElement = document.getElementById('score');
        const gameOverElement = document.getElementById('gameOver');
        const finalScoreElement = document.getElementById('finalScore');

        // Configuración del juego
        const gridSize = 20; // Tamaño de cada celda
        const tileCount = canvas.width / gridSize; // 20x20 grid

        let snake = [
            {x: 10, y: 10} // Snake inicial
        ];
        let food = {};
        let dx = 0; // Dirección X
        let dy = 0; // Dirección Y
        let score = 0;
        let gameRunning = true;

        // Generar comida aleatoria
        function randomFood() {
            food = {
                x: Math.floor(Math.random() * tileCount),
                y: Math.floor(Math.random() * tileCount)
            };
            // Asegurar que no aparezca en el snake
            for (let segment of snake) {
                if (segment.x === food.x && segment.y === food.y) {
                    randomFood();
                    return;
                }
            }
        }

        // Dibujar el juego
        function drawGame() {
            // Limpiar canvas
            ctx.fillStyle = '#111';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Mover snake
            const head = {x: snake[0].x + dx, y: snake[0].y + dy};
            snake.unshift(head);

            // ¿Comió comida?
            if (head.x === food.x && head.y === food.y) {
                score += 10;
                scoreElement.textContent = score;
                randomFood();
            } else {
                snake.pop(); // No crece, quita cola
            }

            // Dibujar snake
            ctx.fillStyle = '#0f0'; // Verde
            for (let segment of snake) {
                ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
            }

            // Dibujar comida
            ctx.fillStyle = '#f00'; // Rojo
            ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
        }

        // Detectar colisiones
        function checkCollision() {
            const head = snake[0];
            // Paredes
            if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
                return true;
            }
            // Cuerpo
            for (let i = 1; i < snake.length; i++) {
                if (head.x === snake[i].x && head.y === snake[i].y) {
                    return true;
                }
            }
            return false;
        }

        // Game loop
        function gameLoop() {
            if (!gameRunning) return;

            drawGame();

            if (checkCollision()) {
                gameOver();
                return;
            }

            setTimeout(() => {
                requestAnimationFrame(gameLoop);
            }, 150); // Velocidad (menor = más rápido)
        }

        // Controles
        document.addEventListener('keydown', (e) => {
            if (!gameRunning) return;
            switch(e.key) {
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

        // Game Over
        function gameOver() {
            gameRunning = false;
            finalScoreElement.textContent = score;
            gameOverElement.style.display = 'block';
        }

        // Reiniciar
        function restartGame() {
            snake = [{x: 10, y: 10}];
            dx = 0;
            dy = 0;
            score = 0;
            scoreElement.textContent = 0;
            gameOverElement.style.display = 'none';
            gameRunning = true;
            randomFood();
            gameLoop();
        }

        // Iniciar juego
        randomFood();
        gameLoop();