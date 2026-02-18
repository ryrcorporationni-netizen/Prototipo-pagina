async function changeLanguage(lang) {
    try {
        const response = await fetch('./json/languages.json');
        const data = await response.json();
        const texts = data[lang];

        // Cambia todos los elementos con data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (texts[key]) {
                el.innerText = texts[key];
            }
        });

        // Cambia también los placeholders de los inputs (opcional)
        // Ejemplo para el formulario si le pones data-i18n-placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (texts[key]) {
                el.placeholder = texts[key];
            }
        });

        localStorage.setItem('lang', lang);
        document.documentElement.lang = lang;

    } catch (error) {
        console.error("Error loading language:", error);
    }
}

// Cargar idioma guardado al abrir la web
window.addEventListener('DOMContentLoaded', () => {
    const userLang = localStorage.getItem('lang') || 'en';
    changeLanguage(userLang);
});