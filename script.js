const themeBtn = document.getElementById('theme-toggle');

themeBtn.addEventListener('click', () => {

    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        themeBtn.textContent = "☀️ Светлая тема";
    } else {
        themeBtn.textContent = "🌙 Темная тема";
    }
});

const modal = document.getElementById('modal');
const openBtn = document.getElementById('open-modal');
const closeBtn = document.querySelector('.close-btn');

openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }

});
//на это ушло 4 часа, жалею ли я? Да и очень, я не буду тыкать везде пояснения, на этом все
