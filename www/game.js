class SpaceShooterGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.gameRunning = false;
        this.score = 0;
        this.lives = 3;
        
        // Game objects
        this.player = null;
        this.enemies = [];
        this.bullets = [];
        this.stars = [];
        this.explosions = [];
        
        // Game settings
        this.enemySpawnTimer = 0;
        this.enemySpawnInterval = 60;
        this.bulletTimer = 0;
        this.bulletInterval = 15;
        
        // Touch controls
        this.touchX = null;
        this.touchY = null;
        
        this.setupCanvas();
        this.setupEventListeners();
        this.createStars();
    }
    
    setupCanvas() {
        const container = document.getElementById('gameContainer');
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
        
        // Handle resize
        window.addEventListener('resize', () => {
            this.canvas.width = container.clientWidth;
            this.canvas.height = container.clientHeight;
        });
    }
    
    setupEventListeners() {
        // Touch controls
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            this.touchX = touch.clientX - rect.left;
            this.touchY = touch.clientY - rect.top;
        });
        
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            this.touchX = touch.clientX - rect.left;
            this.touchY = touch.clientY - rect.top;
        });
        
        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.touchX = null;
            this.touchY = null;
        });
        
        // Mouse controls for testing
        this.canvas.addEventListener('mousedown', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.touchX = e.clientX - rect.left;
            this.touchY = e.clientY - rect.top;
        });
        
        this.canvas.addEventListener('mousemove', (e) => {
            if (this.touchX !== null) {
                const rect = this.canvas.getBoundingClientRect();
                this.touchX = e.clientX - rect.left;
                this.touchY = e.clientY - rect.top;
            }
        });
        
        this.canvas.addEventListener('mouseup', (e) => {
            this.touchX = null;
            this.touchY = null;
        });
    }
    
    createStars() {
        for (let i = 0; i < 50; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 1 + 0.5
            });
        }
    }
    
    start() {
        this.gameRunning = true;
        this.score = 0;
        this.lives = 3;
        this.enemies = [];
        this.bullets = [];
        this.explosions = [];
        
        // Create player
        this.player = {
            x: this.canvas.width / 2,
            y: this.canvas.height - 80,
            width: 40,
            height: 40,
            speed: 5
        };
        
        this.updateUI();
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update() {
        // Update player position
        if (this.touchX !== null && this.player) {
            const targetX = this.touchX;
            const targetY = this.touchY;
            
            // Smooth movement
            const dx = targetX - this.player.x;
            const dy = targetY - this.player.y;
            
            this.player.x += dx * 0.1;
            this.player.y += dy * 0.1;
            
            // Keep player in bounds
            this.player.x = Math.max(20, Math.min(this.canvas.width - 20, this.player.x));
            this.player.y = Math.max(20, Math.min(this.canvas.height - 20, this.player.y));
        }
        
        // Auto-fire bullets
        this.bulletTimer++;
        if (this.bulletTimer >= this.bulletInterval && this.player) {
            this.bullets.push({
                x: this.player.x,
                y: this.player.y - 20,
                width: 4,
                height: 10,
                speed: 8
            });
            this.bulletTimer = 0;
        }
        
        // Update bullets
        this.bullets = this.bullets.filter(bullet => {
            bullet.y -= bullet.speed;
            return bullet.y > -10;
        });
        
        // Spawn enemies
        this.enemySpawnTimer++;
        if (this.enemySpawnTimer >= this.enemySpawnInterval) {
            this.enemies.push({
                x: Math.random() * (this.canvas.width - 40) + 20,
                y: -40,
                width: 35,
                height: 35,
                speed: Math.random() * 2 + 1,
                type: Math.random() > 0.7 ? 'strong' : 'normal'
            });
            this.enemySpawnTimer = 0;
            
            // Increase difficulty
            if (this.enemySpawnInterval > 30) {
                this.enemySpawnInterval -= 0.5;
            }
        }
        
        // Update enemies
        this.enemies = this.enemies.filter(enemy => {
            enemy.y += enemy.speed;
            
            // Sine wave movement for some enemies
            if (enemy.type === 'strong') {
                enemy.x += Math.sin(enemy.y * 0.02) * 2;
            }
            
            return enemy.y < this.canvas.height + 40;
        });
        
        // Update stars
        this.stars.forEach(star => {
            star.y += star.speed;
            if (star.y > this.canvas.height) {
                star.y = 0;
                star.x = Math.random() * this.canvas.width;
            }
        });
        
        // Update explosions
        this.explosions = this.explosions.filter(explosion => {
            explosion.radius += 2;
            explosion.opacity -= 0.05;
            return explosion.opacity > 0;
        });
        
        // Check collisions
        this.checkCollisions();
    }
    
    checkCollisions() {
        // Bullet-enemy collisions
        this.bullets.forEach((bullet, bulletIndex) => {
            this.enemies.forEach((enemy, enemyIndex) => {
                if (this.isColliding(bullet, enemy)) {
                    // Create explosion
                    this.explosions.push({
                        x: enemy.x,
                        y: enemy.y,
                        radius: 20,
                        opacity: 1
                    });
                    
                    // Remove bullet and enemy
                    this.bullets.splice(bulletIndex, 1);
                    this.enemies.splice(enemyIndex, 1);
                    
                    // Update score
                    this.score += enemy.type === 'strong' ? 20 : 10;
                    this.updateUI();
                }
            });
        });
        
        // Player-enemy collisions
        if (this.player) {
            this.enemies.forEach((enemy, index) => {
                if (this.isColliding(this.player, enemy)) {
                    // Create explosion
                    this.explosions.push({
                        x: enemy.x,
                        y: enemy.y,
                        radius: 30,
                        opacity: 1
                    });
                    
                    // Remove enemy
                    this.enemies.splice(index, 1);
                    
                    // Decrease lives
                    this.lives--;
                    this.updateUI();
                    
                    if (this.lives <= 0) {
                        this.gameOver();
                    }
                }
            });
        }
    }
    
    isColliding(obj1, obj2) {
        return obj1.x < obj2.x + obj2.width &&
               obj1.x + obj1.width > obj2.x &&
               obj1.y < obj2.y + obj2.height &&
               obj1.y + obj1.height > obj2.y;
    }
    
    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'rgba(0, 4, 40, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw stars
        this.ctx.fillStyle = 'white';
        this.stars.forEach(star => {
            this.ctx.globalAlpha = 0.8;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
        this.ctx.globalAlpha = 1;
        
        // Draw player (spaceship)
        if (this.player) {
            this.ctx.save();
            this.ctx.translate(this.player.x, this.player.y);
            
            // Draw spaceship body
            this.ctx.fillStyle = '#00ff00';
            this.ctx.beginPath();
            this.ctx.moveTo(0, -20);
            this.ctx.lineTo(-15, 20);
            this.ctx.lineTo(0, 10);
            this.ctx.lineTo(15, 20);
            this.ctx.closePath();
            this.ctx.fill();
            
            // Draw cockpit
            this.ctx.fillStyle = '#0044ff';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, 5, 0, Math.PI * 2);
            this.ctx.fill();
            
            this.ctx.restore();
        }
        
        // Draw enemies
        this.enemies.forEach(enemy => {
            this.ctx.save();
            this.ctx.translate(enemy.x, enemy.y);
            
            if (enemy.type === 'strong') {
                // Strong enemy (red)
                this.ctx.fillStyle = '#ff0000';
                this.ctx.beginPath();
                this.ctx.arc(0, 0, enemy.width / 2, 0, Math.PI * 2);
                this.ctx.fill();
                
                // Inner circle
                this.ctx.fillStyle = '#aa0000';
                this.ctx.beginPath();
                this.ctx.arc(0, 0, enemy.width / 3, 0, Math.PI * 2);
                this.ctx.fill();
            } else {
                // Normal enemy (orange)
                this.ctx.fillStyle = '#ff8800';
                this.ctx.beginPath();
                this.ctx.moveTo(0, enemy.height / 2);
                this.ctx.lineTo(-enemy.width / 2, -enemy.height / 2);
                this.ctx.lineTo(enemy.width / 2, -enemy.height / 2);
                this.ctx.closePath();
                this.ctx.fill();
            }
            
            this.ctx.restore();
        });
        
        // Draw bullets
        this.ctx.fillStyle = '#00ffff';
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = '#00ffff';
        this.bullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x - bullet.width / 2, bullet.y, bullet.width, bullet.height);
        });
        this.ctx.shadowBlur = 0;
        
        // Draw explosions
        this.explosions.forEach(explosion => {
            this.ctx.globalAlpha = explosion.opacity;
            this.ctx.strokeStyle = '#ffaa00';
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.arc(explosion.x, explosion.y, explosion.radius, 0, Math.PI * 2);
            this.ctx.stroke();
            
            this.ctx.strokeStyle = '#ff0000';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(explosion.x, explosion.y, explosion.radius * 0.7, 0, Math.PI * 2);
            this.ctx.stroke();
        });
        this.ctx.globalAlpha = 1;
    }
    
    updateUI() {
        document.getElementById('score').textContent = `Score: ${this.score}`;
        
        let hearts = '';
        for (let i = 0; i < this.lives; i++) {
            hearts += '❤️';
        }
        document.getElementById('lives').textContent = `Lives: ${hearts}`;
    }
    
    gameOver() {
        this.gameRunning = false;
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOverScreen').classList.remove('hidden');
    }
}

// Global game instance
let game;

function startGame() {
    document.getElementById('startScreen').classList.add('hidden');
    if (!game) {
        game = new SpaceShooterGame();
    }
    game.start();
}

function restartGame() {
    document.getElementById('gameOverScreen').classList.add('hidden');
    game.start();
}
