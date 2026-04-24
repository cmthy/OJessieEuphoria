let capture;
let frameImg, letterImg;
const vW = 660;
const vH = 480;

let bgMode = 0; 
let bgProps = {
    c1: '#e2b1c0',
    c2: '#d499ab',
    size: 20,
    randomSeedValue: 0
};

function preload() {
    frameImg = loadImage('frame.png');
    
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    capture = createCapture(VIDEO);
    capture.size(vW, vH);
    capture.hide();
    updateBgProps(); 
}

function draw() {
    randomSeed(bgProps.randomSeedValue);
    background(bgProps.c1);

    // 1. Vẽ Background
    push();
    if (bgMode === 0) drawStripes();
    else if (bgMode === 1) drawDots();
    else if (bgMode === 2) drawStars();
    else if (bgMode === 3) drawPlaid();
    else if (bgMode === 4) drawBows();
    pop();

    // 2. Vẽ Video Camera
    push();
    translate(width / 2, height / 2);
    scale(-1, 1);
    imageMode(CENTER);
    image(capture, 0, 0, vW, vH);
    pop();

    // 3. Vẽ Khung Overlay & Letter
    push();
    imageMode(CENTER);
    if (frameImg) image(frameImg, width / 2, height / 2, vW + 240, vH + 225);
    if (letterImg) image(letterImg, width - 150, height - 150, 200, 150);
    pop();
}

function mousePressed() {
    bgMode = (bgMode + 1) % 5; 
    updateBgProps();
}

function updateBgProps() {
    let colors = ['#e2b1c0', '#d499ab', '#cda2ab', '#b68691', '#e3d7a3', '#f5989d', '#ea618e', '#905c40', '#7d483e'];
    bgProps.c1 = random(colors);
    bgProps.c2 = random(colors);
    while(bgProps.c1 === bgProps.c2) { bgProps.c2 = random(colors); }

    bgProps.size = random(35, 55); 
    bgProps.randomSeedValue = random(10000); 
}

// --- HÀM VẼ NƠ BO GÓC MỀM MẠI ---
// --- HÀM VẼ NƠ TAM GIÁC BO GÓC NHẸ (Quadratic Bezier) ---
function drawBows() {
    // 1. Nền và màu sắc (giữ nguyên logic của bạn)
    background(bgProps.c1);
    fill(bgProps.c2);
    noStroke();

    let spacing = bgProps.size * 4;
    let row = 0;

    for (let y = -spacing; y < height + spacing; y += spacing * 0.7) {
        let xOff = (row % 2 === 0) ? 0 : spacing / 2; // So le

        for (let x = -spacing; x < width + spacing; x += spacing) {
            push();
            
            // 2. Kích thước và vị trí to nhỏ ngẫu nhiên (giữ nguyên logic)
            let bS = (bgProps.size / 2) * random(0.8, 1.3); 
            translate(x + xOff, y);
            rotate(random(-0.3, 0.3));

            // --- 3. VẼ CÁI NƠ TAM GIÁC BO GÓC NHẸ ---
            let roundFactor = bS * 0.2; // ĐỘ BO GÓC (Tăng/giảm số này để chỉnh độ bo)

            // Cánh nơ bên TÂY (Left Bow Loop)
            beginShape();
            vertex(0, 0); // Điểm tâm
            // Góc trên bên trái (bo nhẹ)
            quadraticVertex(-bS - roundFactor, -bS + roundFactor, -bS, -bS);
            // Góc dưới bên trái (bo nhẹ)
            quadraticVertex(-bS - roundFactor, bS - roundFactor, 0, 0); 
            endShape(CLOSE);

            // Cánh nơ bên ĐÔNG (Right Bow Loop)
            beginShape();
            vertex(0, 0); // Điểm tâm
            // Góc trên bên phải (bo nhẹ)
            quadraticVertex(bS + roundFactor, -bS + roundFactor, bS, -bS);
            // Góc dưới bên phải (bo nhẹ)
            quadraticVertex(bS + roundFactor, bS - roundFactor, 0, 0);
            endShape(CLOSE);

            // Nút thắt nơ tròn (có bo nhẹ để khớp tổng thể)
            ellipse(0, 0, bS * 0.6, bS * 0.6);
            
            pop();
        }
        row++;
    }
}

// --- CÁC HÀM PATTERN KHÁC (GIỮ NGUYÊN LOGIC SO LE) ---
function drawDots() {
    fill(bgProps.c2); noStroke();
    let spacing = bgProps.size * 2.5;
    let row = 0;
    for (let y = -spacing; y < height + spacing; y += spacing * 0.8) {
        let xOff = (row % 2 === 0) ? 0 : spacing / 2;
        for (let x = -spacing; x < width + spacing; x += spacing) {
            let r = bgProps.size * random(0.5, 1.2);
            ellipse(x + xOff, y, r, r);
        }
        row++;
    }
}

function drawStars() {
    fill(bgProps.c2); noStroke();
    let spacing = bgProps.size * 3;
    let row = 0;
    for (let y = -spacing; y < height + spacing; y += spacing * 0.8) {
        let xOff = (row % 2 === 0) ? 0 : spacing / 2;
        for (let x = -spacing; x < width + spacing; x += spacing) {
            push();
            let r = bgProps.size * random(0.4, 1);
            translate(x + xOff, y);
            rotate(random(TWO_PI));
            drawStarShape(0, 0, r/2.5, r, 5);
            pop();
        }
        row++;
    }
}

function drawStripes() {
    let s = bgProps.size;
    for (let x = -s; x < width + s; x += s * 2) {
        noStroke();
        fill(bgProps.c1); rect(x, 0, s, height);
        fill(bgProps.c2); rect(x + s, 0, s, height);
    }
}

function drawPlaid() {
    stroke(bgProps.c2);
    strokeWeight(bgProps.size / 5);
    let s = bgProps.size * 1.4;
    for (let i = -height; i < width + height; i += s) {
        line(i, 0, i + height, height); 
        line(i + height, 0, i, height); 
    }
}

function drawStarShape(x, y, r1, r2, n) {
    let angle = TWO_PI / n;
    let halfAngle = angle / 2.0;
    beginShape();
    for (let a = 0; a < TWO_PI; a += angle) {
        let sx = x + cos(a) * r2;
        let sy = y + sin(a) * r2;
        vertex(sx, sy);
        sx = x + cos(a + halfAngle) * r1;
        sy = y + sin(a + halfAngle) * r1;
        vertex(sx, sy);
    }
    endShape(CLOSE);
}

function keyPressed() {
    if (key === 'j' || key === 'J') {
        saveCanvas('HappyHappyJE', 'png');
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    
    // Tính lại kích thước camera khi xoay màn hình
    vW = min(windowWidth * 0.9, 660);
    vH = vW * (3/4);
}
