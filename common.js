// ===== COMMON.JS =====
console.log('Веб-справочник загружен!');

// Активная ссылка в навигации
document.querySelectorAll('.nav a').forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add('active');
    }
});