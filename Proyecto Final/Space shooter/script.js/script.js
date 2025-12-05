const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');
        const scoreElement = document.getElementById('score');
        const levelElement = document.getElementById('level');
        const gameOverElement = document.getElementById('gameOver');
        const finalScoreElement = document.getElementById('finalScore');

        // Configuración
        const player = {
            x: canvas.width / 2 - 25,
            y: canvas.height - 80,
            width: 50,
            height: 50,
            speed: 5
        };
        let bullets = [];
        let enemies = [];
        let stars = []; // Fondo estrellado
        let score = 0;
        let level = 1;
        let gameRunning = true;
        let shootCooldown = 0;
        let enemySpawnTimer = 0;
        let starsSpeed = 1;

        // Inicializar estrellas
        for (let i = 0; i < 100; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speed: Math.random() * 2 + 1
            });
        }

        // Dibujar nave (triángulo simple)
        function drawPlayer() {
            ctx.fillStyle = '#00f'; // Azul
            ctx.beginPath();
            ctx.moveTo(player.x + player.width / 2, player.y);
            ctx.lineTo(player.x, player.y + player.height);
            ctx.lineTo(player.x + player.width, player.y + player.height);
            ctx.closePath();
            ctx.fill();
            // Alas
            ctx.fillStyle = '#0ff';
            ctx.fillRect(player.x + 5, player.y + player.height - 15, 10, 15);
            ctx.fillRect(player.x + player.width - 15, player.y + player.height - 15, 10, 15);
        }

        // Disparar bala
        function shoot() {
            if (shootCooldown <= 0) {
                bullets.push({
                    x: player.x + player.width / 2 - 2.5,
                    y: player.y
                });
                shootCooldown = 10; // Cooldown para no spam
            }
        }

        // Dibujar bala
        function drawBullet(bullet) {
            ctx.fillStyle = '#ff0'; // Amarillo
            ctx.fillRect(bullet.x, bullet.y, 5, 15);
        }

        // Dibujar enemigo (círculo rojo)
        function drawEnemy(enemy) {
            ctx.fillStyle = '#f00'; // Rojo
            ctx.beginPath();
            ctx.arc(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, enemy.width / 2, 0, Math.PI * 2);
            ctx.fill();
        }

        // Dibujar estrellas
        function drawStars() {
            ctx.fillStyle = '#fff';
            for (let star of stars) {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
                star.y += star.speed + starsSpeed;
                if (star.y > canvas.height) {
                    star.y = 0;
                    star.x = Math.random() * canvas.width;
                }
            }
        }

        // Actualizar balas
        function updateBullets() {
            for (let i = bullets.length - 1; i >= 0; i--) {
                bullets[i].y -= 10;
                if (bullets[i].y < 0) {
                    bullets.splice(i, 1);
                }
            }
        }

        // Actualizar enemigos
        function updateEnemies() {
            for (let i = enemies.length - 1; i >= 0; i--) {
                enemies[i].y += enemies[i].speed;
                if (enemies[i].y > canvas.height) {
                    enemies.splice(i, 1);
                }
            }
        }

        // Spawn enemigo
        function spawnEnemy() {
            enemies.push({
                x: Math.random() * (canvas.width - 40),
                y: -40,
                width: 40,
                height: 40,
                speed: 2 + level * 0.5
            });
        }

        // Colisiones
        function checkCollisions() {
            // Balas vs Enemigos
            for (let i = bullets.length - 1; i >= 0; i--) {
                for (let j = enemies.length - 1; j >= 0; j--) {
                    if (bullets[i].x < enemies[j].x + enemies[j].width &&
                        bullets[i].x + 5 > enemies[j].x &&
                        bullets[i].y < enemies[j].y + enemies[j].height &&
                        bullets[i].y + 15 > enemies[j].y) {
                        enemies.splice(j, 1);
                        bullets.splice(i, 1);
                        score += 10;
                        updateUI();
                        return;
                    }
                }
            }
            // Enemigos vs Jugador
            for (let enemy of enemies) {
                if (player.x < enemy.x + enemy.width &&
                    player.x + player.width > enemy.x &&
                    player.y < enemy.y + enemy.height &&
                    player.y + player.height > enemy.y) {
                    gameOver();
                    return;
                }
            }
        }

        // Actualizar UI
        function updateUI() {
            scoreElement.textContent = score;
            levelElement.textContent = Math.floor(score / 100) + 1;
            level = Math.floor(score / 100) + 1;
        }

        // Game loop
        function gameLoop() {
            if (!gameRunning) return;

            // Limpiar canvas
            ctx.fillStyle = 'rgba(0, 0, 20, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Dibujar fondo
            drawStars();

            // Lógica
            updateBullets();
            updateEnemies();
            checkCollisions();

            // Spawn enemigos (más frecuentes por nivel)
            enemySpawnTimer++;
            if (enemySpawnTimer > 60 - level * 3) {
                spawnEnemy();
                enemySpawnTimer = 0;
            }

            // Cooldown disparo
            if (shootCooldown > 0) shootCooldown--;

            // Dibujar todo
            drawPlayer();
            bullets.forEach(drawBullet);
            enemies.forEach(drawEnemy);

            starsSpeed = 1 + level * 0.2;

            requestAnimationFrame(gameLoop);
        }

        // Controles
        document.addEventListener('keydown', (e) => {
            if (!gameRunning) return;
            switch(e.code) {
                case 'ArrowLeft':
                    player.x = Math.max(0, player.x - player.speed);
                    break;
                case 'ArrowRight':
                    player.x = Math.min(canvas.width - player.width, player.x + player.speed);
                    break;
                case 'Space':
                    e.preventDefault();
                    shoot();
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
            bullets = [];
            enemies = [];
            score = 0;
            level = 1;
            shootCooldown = 0;
            enemySpawnTimer = 0;
            player.x = canvas.width / 2 - 25;
            updateUI();
            gameOverElement.style.display = 'none';
            gameRunning = true;
            gameLoop();
        }

        // Iniciar
        updateUI();
        gameLoop();