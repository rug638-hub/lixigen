const themeBtn = document.getElementById('theme-toggle');

// Добавляем событие клика
themeBtn.addEventListener('click', () => {
    // Переключаем класс light-mode у всего документа
    document.body.classList.toggle('light-mode');

    // Опционально: меняем текст на кнопке
    if (document.body.classList.contains('light-mode')) {
        themeBtn.textContent = "☀️ Светлая тема";
    } else {
        themeBtn.textContent = "🌙 Темная тема";
    }
});

// 2. Логика модального окна
const modal = document.getElementById('modal');
const openBtn = document.getElementById('open-modal');
const closeBtn = document.querySelector('.close-btn');

// Открыть
openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

// Закрыть при клике на крестик
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Закрыть при клике вне окна
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});