document.addEventListener("DOMContentLoaded", function () {
    const targetValue = 400000; // Целевое значение заработка
    const duration = 2000;      // Длительность анимации в миллисекундах
    const numberElement = document.querySelector('.course__number');
    const progressBar = document.querySelector('progress');

    let startTime = null;

    function animate(timestamp) {
        if (!startTime) startTime = timestamp;

        const elapsedTime = timestamp - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const currentValue = Math.floor(progress * targetValue); // Текущее значение заработка

        numberElement.textContent = `${currentValue.toLocaleString()}₽`;
        progressBar.value = currentValue;

        if (elapsedTime < duration) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
});