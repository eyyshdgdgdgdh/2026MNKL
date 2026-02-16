const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
const wishBtn = document.getElementById('wishBtn');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');
const modalContent = document.getElementById('modal-content');
const leftLantern = document.querySelector('.lantern.left');
const rightLantern = document.querySelector('.lantern.right');
const titleElement = document.querySelector('.title');

let particles = [];
const colors = ['#ff0000', '#ffd700', '#ff4500', '#ff8c00', '#ffffff'];
const secretCode = ['2', '0', '2', '6'];
let secretIndex = 0;
let lanternClickCount = 0;
let lanternClickTimer = null;

// 设置画布大小
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = {
            x: (Math.random() - 0.5) * 8,
            y: (Math.random() - 0.5) * 8
        };
        this.alpha = 1;
        this.friction = 0.95;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= 0.01;
    }
}

function createFirework(x, y) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.fillStyle = 'rgba(139, 0, 0, 0.1)'; // 渐隐背景色
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
        if (particle.alpha > 0) {
            particle.update();
            particle.draw();
        } else {
            particles.splice(index, 1);
        }
    });

    // 随机自动燃放烟花
    if (Math.random() < 0.05) {
        createFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.7);
    }
}

animate();

// 祝福语库
const blessings = [
    "马到成功，步步高升！",
    "一马当先，前程似锦！",
    "龙马精神，身体健康！",
    "马不停蹄，财源广进！",
    "策马扬鞭，志向远大！",
    "金马送福，阖家幸福！",
    "骏马奔腾，事业飞跃！",
    "马嘶春晓，好运连连！",
    "马上有钱，钱包鼓鼓！",
    "马上有福，喜事连连！",
    "千里良驹，贵人相助！",
    "星光照马蹄，心想事成！",
    "马如疾风，目标达成！",
    "马蹄声声，幸福安康！",
    "御风骏马，梦想成真！",
    "骏马踏瑞雪，吉祥满人间！"
];

// 展示祝福语的函数
function showBlessing(customText) {
    const text = typeof customText === 'string'
        ? customText
        : blessings[Math.floor(Math.random() * blessings.length)];
    modalContent.innerText = text;
    overlay.classList.remove('hidden');
    overlay.style.display = 'flex';
    
    createFirework(window.innerWidth / 2, window.innerHeight / 2);
}

wishBtn.addEventListener('click', showBlessing);

window.addEventListener('keydown', (e) => {
    // 如果弹窗已经显示，按任意键或特定键关闭它
    if (overlay.style.display === 'flex') {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
            overlay.style.display = 'none';
        }
        return;
    }

    if (e.key === 'Enter' || e.key === ' ' || e.key.toLowerCase() === 'b') {
        showBlessing();
    }

    if (e.key === secretCode[secretIndex]) {
        secretIndex += 1;
        if (secretIndex === secretCode.length) {
            secretIndex = 0;
            showBlessing('隐藏彩蛋：2026 年，愿你四季平安，马到功成！');
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    createFirework(Math.random() * window.innerWidth, Math.random() * window.innerHeight * 0.7);
                }, i * 180);
            }
            if (titleElement) {
                titleElement.style.transition = 'transform 0.6s ease, text-shadow 0.6s ease';
                titleElement.style.transform = 'scale(1.1)';
                titleElement.style.textShadow = '0 0 30px rgba(255, 215, 0, 0.9)';
                setTimeout(() => {
                    titleElement.style.transform = '';
                    titleElement.style.textShadow = '';
                }, 800);
            }
        }
    } else if (e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt') {
        secretIndex = 0;
    }
});

closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
});

canvas.addEventListener('click', (e) => {
    createFirework(e.clientX, e.clientY);
});

function handleLanternEasterEgg() {
    lanternClickCount += 1;
    if (lanternClickTimer) {
        clearTimeout(lanternClickTimer);
    }
    lanternClickTimer = setTimeout(() => {
        lanternClickCount = 0;
    }, 1200);
    if (lanternClickCount >= 5) {
        lanternClickCount = 0;
        showBlessing('隐藏彩蛋：好运高挂，福到你家，马运亨通！ps：新年快乐！小小');
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                createFirework(Math.random() * window.innerWidth, Math.random() * window.innerHeight * 0.5);
            }, i * 150);
        }
    }
}

if (leftLantern && rightLantern) {
    leftLantern.addEventListener('click', handleLanternEasterEgg);
    rightLantern.addEventListener('click', handleLanternEasterEgg);
}
