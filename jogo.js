document.addEventListener('DOMContentLoaded', () => {
    const character = document.getElementById('character');
    const map = document.getElementById('map');
    const enemies = Array.from(document.querySelectorAll('.enemy'));
    const shootSound = document.getElementById('shoot-sound');
    const enemyShootSound = document.getElementById('enemy-shoot-sound');
    const healthBar = document.getElementById('health');
    const gameOverScreen = document.getElementById('game-over-screen');
    const restartButton = document.getElementById('restart-button');
    const missionCompleteScreen = document.getElementById('mission-complete-screen');
    const nextLevelButton = document.getElementById('next-level-button');

    let positionX = map.clientWidth / 2 - character.clientWidth / 2;
    let positionY = map.clientHeight / 2 - character.clientHeight / 2;
    const speed = 5;
    let keysPressed = {};

    let health = 100; // Vida inicial do personagem
    let gameOver = false; // Estado de Game Over

    function moveCharacter() {
        if (keysPressed['w'] && positionY > 0) {
            positionY -= speed;
        }
        if (keysPressed['s'] && positionY < map.clientHeight - character.clientHeight) {
            positionY += speed;
        }
        if (keysPressed['a'] && positionX > 0) {
            positionX -= speed;
        }
        if (keysPressed['d'] && positionX < map.clientWidth - character.clientWidth) {
            positionX += speed;
        }

        character.style.left = positionX + 'px';
        character.style.top = positionY + 'px';

        if (!gameOver) {
            requestAnimationFrame(moveCharacter);
        }
    }

    document.addEventListener('keydown', (event) => {
        keysPressed[event.key.toLowerCase()] = true; // Certifique-se de que as teclas sejam minúsculas
    });

    document.addEventListener('keyup', (event) => {
        keysPressed[event.key.toLowerCase()] = false;
    });

    function moveEnemies() {
        enemies.forEach(enemy => {
            const randomX = Math.random() * (map.clientWidth - enemy.clientWidth);
            const randomY = Math.random() * (map.clientHeight - enemy.clientHeight);

            const moveInterval = setInterval(() => {
                const dx = randomX - enemy.offsetLeft;
                const dy = randomY - enemy.offsetTop;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx);

                if (distance > 5) {
                    enemy.style.left = (enemy.offsetLeft + Math.cos(angle) * 2) + 'px';
                    enemy.style.top = (enemy.offsetTop + Math.sin(angle) * 2) + 'px';
                } else {
                    clearInterval(moveInterval);
                }
            }, 16);
        });
    }

    function shoot(x, y, targetX, targetY, bulletClass, sound, isEnemy = false) {
        const bullet = document.createElement('div');
        bullet.className = bulletClass;
        bullet.style.left = x + 'px';
        bullet.style.top = y + 'px';
        map.appendChild(bullet);

        const angle = Math.atan2(targetY - y, targetX - x);
        const bulletSpeed = 10;
        const bulletVelocityX = Math.cos(angle) * bulletSpeed;
        const bulletVelocityY = Math.sin(angle) * bulletSpeed;
        let distanceTraveled = 0;
        const maxDistance = 800;

        sound.play();  // Reproduz o som do tiro

        const bulletInterval = setInterval(() => {
            bullet.style.left = bullet.offsetLeft + bulletVelocityX + 'px';
            bullet.style.top = bullet.offsetTop + bulletVelocityY + 'px';
            distanceTraveled += bulletSpeed;

            // Verifica se o personagem foi atingido por um tiro de inimigo
            if (isEnemy && checkCollision(bullet, character)) {
                decreaseHealth(10); // Diminui a vida em 10 ao ser atingido
                bullet.remove();
                clearInterval(bulletInterval);
            }

            // Verifica se o inimigo foi atingido por um tiro do personagem
            if (!isEnemy) {
                enemies.forEach((enemy, index) => {
                    if (checkCollision(bullet, enemy)) {
                        enemy.remove();
                        enemies.splice(index, 1); // Remove o inimigo da lista
                        bullet.remove();
                        clearInterval(bulletInterval);

                        // Verifica se todos os inimigos foram eliminados
                        if (enemies.length === 0) {
                            missionComplete();
                        }
                    }
                });
            }

            if (distanceTraveled >= maxDistance) {
                bullet.remove();
                clearInterval(bulletInterval);
            }
        }, 16);
    }

    function characterShoot(event) {
        const mapRect = map.getBoundingClientRect(); // Pega as dimensões e posição do mapa
        const targetX = event.clientX - mapRect.left; // Ajusta a posição X do clique
        const targetY = event.clientY - mapRect.top;  // Ajusta a posição Y do clique

        const characterCenterX = positionX + character.clientWidth / 2;
        const characterCenterY = positionY + character.clientHeight / 2;
        shoot(characterCenterX, characterCenterY, targetX, targetY, 'bullet', shootSound);
    }

    function enemyShoot() {
        enemies.forEach(enemy => {
            const enemyCenterX = enemy.offsetLeft + enemy.clientWidth / 2;
            const enemyCenterY = enemy.offsetTop + enemy.clientHeight / 2;
            shoot(enemyCenterX, enemyCenterY, positionX + character.clientWidth / 2, positionY + character.clientHeight / 2, 'bullet', enemyShootSound, true);
        });
    }

    function decreaseHealth(amount) {
        health -= amount;
        healthBar.style.width = health + '%';
        if (health <= 0) {
            gameOver = true;
            showGameOver();
        }
    }

    function checkCollision(bullet, target) {
        const bulletRect = bullet.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        return (
            bulletRect.left < targetRect.right &&
            bulletRect.right > targetRect.left &&
            bulletRect.top < targetRect.bottom &&
            bulletRect.bottom > targetRect.top
        );
    }

    function showGameOver() {
        gameOverScreen.style.display = 'block';
        setTimeout(() => {
            restartButton.style.display = 'block';
        }, 3000); // Exibe o botão de reiniciar após 3 segundos
    }

    function missionComplete() {
        missionCompleteScreen.style.display = 'block';
        nextLevelButton.style.display = 'block';
    }

    restartButton.addEventListener('click', () => {
        window.location.reload(); // Reinicia o jogo
    });

    nextLevelButton.addEventListener('click', () => {
        // Código para iniciar o próximo nível ou redirecionar para outra página
        console.log('Próximo nível iniciado');
    });

    moveCharacter();
    moveEnemies();

    document.addEventListener('click', characterShoot);
    setInterval(enemyShoot, 1000); // Inimigos atiram a cada 1 segundo
});
