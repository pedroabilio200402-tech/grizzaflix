const themeToggleBtn = document.getElementById('theme-toggle');

const THEME_KEY = 'netflixTheme';

function setTheme(isLight) {
    if (isLight) {
        document.body.classList.add('light-theme');
        themeToggleBtn.textContent = 'Modo escuro';
        themeToggleBtn.setAttribute('aria-label', 'Ativar modo escuro');
        localStorage.setItem(THEME_KEY, 'light');
    } else {
        document.body.classList.remove('light-theme');
        themeToggleBtn.textContent = 'Modo claro';
        themeToggleBtn.setAttribute('aria-label', 'Ativar modo claro');
        localStorage.setItem(THEME_KEY, 'dark');
    }
}

themeToggleBtn.addEventListener('click', () => {
    setTheme(!document.body.classList.contains('light-theme'));
});

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === 'light') {
    setTheme(true);
} else if (savedTheme === 'dark') {
    setTheme(false);
} else {
    // Se preferir detectar tema do sistema:
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    setTheme(prefersLight);
}
