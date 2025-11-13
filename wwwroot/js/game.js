let context;
let dotNetHelper;
let isLoopRunning = false;
let loadedImages = {};

export function drawText(text, x, y, font, color, alignment = "center") {
    context.font = font;
    context.fillStyle = color;
    context.textAlign = alignment;
    context.fillText(text, x, y);
}

export function drawStrokedRect(x, y, width, height, color, lineWidth) {
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.strokeRect(x, y, width, height);
}

export function loadImage(imageUrl) {
    return new Promise(resolve => {
        let img = new Image();
        img.src = imageUrl;
        img.onload = () => {
            loadedImages[imageUrl] = img;
            resolve(true);
        };
        img.onerror = () => {
            console.error(`Falha ao carregar a imagem: ${imageUrl}`);
            resolve(false); // Resolve mesmo em caso de erro para não travar a aplicação
        };
    });
}

export function drawImage(imageUrl, x, y, width, height) {
    let img = loadedImages[imageUrl];
    if (img) {
        context.drawImage(img, x, y, width, height);
    }
}

export function initCanvas(canvas, dotNetRef) {
    context = canvas.getContext('2d');
    dotNetHelper = dotNetRef;
    canvas.addEventListener('mousedown', (event) => {
        const rect = canvas.getBoundingClientRect();
        const x = Math.round(event.clientX - rect.left);
        const y = Math.round(event.clientY - rect.top);
        dotNetHelper.invokeMethodAsync('CanvasClick', x, y);
    });
    return context != null;
}

export function clearCanvas() {
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
}

export function drawRect(x, y, width, height, color) {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
}

export function stopGameLoop() {
    isLoopRunning = false;
}

export function startGameLoop() {
    isLoopRunning = true;
    requestAnimationFrame(gameLoop);
}

function gameLoop(timeStamp) {
    if (!isLoopRunning) return; 
    dotNetHelper.invokeMethodAsync('GameLoop', timeStamp);
    requestAnimationFrame(gameLoop);
}