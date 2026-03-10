const dino = document.getElementById('dino');
const princess = document.getElementById('princess');
const scoreDisp = document.getElementById('score');
const message = document.getElementById('message');
const container = document.getElementById('game-container');
const loadingScreen = document.getElementById('loading-screen');
const loadingText = document.getElementById('loading-text');

let isJumping = false;
let cactusCount = 0;
let isGameOver = false;
let dinoPosY = 0;
let velocityY = 0;
const gravity = 0.9;
const targetCactus = 3;
let lastTime = 0;
let activeCacti = [];

function gameLoop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const deltaTime = timestamp - lastTime;
    lastTime = timestamp;

    updateJump();
    updateCacti(deltaTime);

    requestAnimationFrame(gameLoop);
}

function updateJump() {
    if (isJumping) {
        velocityY -= gravity;
        dinoPosY += velocityY;
        
        if (dinoPosY <= 0) {
            dinoPosY = 0;
            isJumping = false;
            dino.classList.remove('jumping');
        }
        dino.style.bottom = dinoPosY + 'px';
    }
}

function startJump() {
    if (!isJumping) {
        isJumping = true;
        velocityY = 16;
        dino.classList.add('jumping');
    }
}

function spawnCactus() {
    if (cactusCount >= targetCactus || isGameOver) return;
    const cactus = document.createElement('div');
    cactus.classList.add('cactus');
    let x = 800;
    cactus.style.left = x + 'px';
    container.appendChild(cactus);
    activeCacti.push({ element: cactus, x: x, jumped: false });
}

function updateCacti(dt) {
    if (isGameOver) return;

    for (let i = activeCacti.length - 1; i >= 0; i--) {
        let cactusObj = activeCacti[i];
        cactusObj.x -= 1.0 * dt; // Tốc độ nhanh bạn đã chỉnh
        cactusObj.element.style.left = cactusObj.x + 'px';

        if (cactusObj.x < 200 && !cactusObj.jumped) {
            startJump();
            cactusObj.jumped = true;
        }

        if (cactusObj.x < -40) {
            container.removeChild(cactusObj.element);
            activeCacti.splice(i, 1);
            cactusCount++;
            scoreDisp.innerText = `Cây đã vượt: ${cactusCount}/3`;
            
            if (cactusCount >= targetCactus) {
                isGameOver = true;
                checkLandingAndFinish(); 
            } else {
                setTimeout(spawnCactus, 900);
            }
        }
    }
}

function checkLandingAndFinish() {
    if (isJumping) {
        requestAnimationFrame(checkLandingAndFinish);
    } else {
        finishGame();
    }
}

function finishGame() {
    let princessX = 800;
    function movePrincess() {
        if (princessX > 130) {
            princessX -= 4;
            princess.style.left = princessX + 'px';
            requestAnimationFrame(movePrincess);
        } else {
            message.style.display = 'block';
            // Gọi loading sau khi gặp Như
            setTimeout(startLoading, 2500);
        }
    }
    movePrincess();
}

function startLoading() {
    loadingScreen.style.display = 'flex';
    let dotCount = 0;
    setInterval(() => {
        dotCount = (dotCount + 1) % 4;
        loadingText.innerText = "Loading" + ".".repeat(dotCount);
    }, 500);

    // --- DÒNG QUAN TRỌNG ĐỂ CHUYỂN TRANG ---
    setTimeout(() => {
        window.location.href = "recharge.html"; 
    }, 3000); // Đợi 3 giây loading rồi qua trang sạc
}

requestAnimationFrame(gameLoop);
setTimeout(spawnCactus, 1000);
window.addEventListener('keydown', (e) => { if (e.code === 'Space') startJump(); });