document.addEventListener('DOMContentLoaded', () => {
    const roseContainer = document.querySelector('.rose-container');
    const line1 = document.getElementById('line1');
    const line2 = document.getElementById('line2');

    // Start bloom animation 
    setTimeout(() => {
        roseContainer.classList.add('bloom');
    }, 100);

    // Text Sequence
    // Bloom is slow and soft (3s). Text appears after.

    setTimeout(() => {
        line1.classList.remove('hidden');
        line1.classList.add('visible');
    }, 3500);

    // Second line
    setTimeout(() => {
        line2.classList.remove('hidden');
        line2.classList.add('visible');
    }, 6000);
});
