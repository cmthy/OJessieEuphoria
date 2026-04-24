// Ngăn p5.js đổi background khi người dùng click vào vùng lá thư
window.addEventListener('load', () => {
    const container = document.querySelector('.letter-container');
    if (container) {
        container.addEventListener('mousedown', (e) => {
            e.stopPropagation(); 
        });
    }
});