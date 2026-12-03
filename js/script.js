document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');

    if (menuButton && navbar) {
        menuButton.addEventListener('click', () => {
            const opened = menuButton.getAttribute('aria-expanded') === 'true';

            menuButton.setAttribute('aria-expanded', String(!opened));
            navbar.classList.toggle('open', !opened);
            menuButton.innerHTML = opened ? '<i class="bx bx-menu"></i>' : '<i class="bx bx-x"></i>';
        });

        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuButton.setAttribute('aria-expanded', 'false');
                navbar.classList.remove('open');
                menuButton.innerHTML = '<i class="bx bx-menu"></i>';
            });
        });
    }

    const languageButton = document.querySelector('.language-toggle');

    const setLanguage = language => {
        document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';

        document.querySelectorAll('[data-pt][data-en]').forEach(element => {
            element.innerHTML = element.dataset[language];
        });

        document.querySelectorAll('.lang-current').forEach(element => {
            element.textContent = language.toUpperCase();
        });
        document.querySelectorAll('.lang-next').forEach(element => {
            element.textContent = language === 'pt' ? 'EN' : 'PT';
        });

        try {
            localStorage.setItem('gabriel-language', language);
        } catch (e) {}
    };

    let language = 'pt';
    try {
        language = localStorage.getItem('gabriel-language') || 'pt';
    } catch (e) {}
    setLanguage(language);

    if (languageButton) {
        languageButton.addEventListener('click', () => {
            setLanguage(document.documentElement.lang.startsWith('pt') ? 'en' : 'pt');
        });
    }

    document.querySelectorAll('.year').forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    const role = document.querySelector('.multiple-text');

    if (role) {
        const roles = ['Web', 'Python', 'C++'];
        let index = 0;

        setInterval(() => {
            index = (index + 1) % roles.length;
            role.classList.add('changing');

            setTimeout(() => {
                role.textContent = roles[index];
                role.classList.remove('changing');
            }, 180);
        }, 2200);
    }

    const form = document.querySelector('#contact-form');

    if (form) {
        form.addEventListener('submit', event => {
            event.preventDefault();

            const values = new FormData(form);
            const destination = 'ggm2@cesar.school';
            const subject = encodeURIComponent(values.get('subject'));
            const body = encodeURIComponent(
                `Nome: ${values.get('name')}\\nEmail: ${values.get('email')}\\n\\n${values.get('message')}`
            );

            window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
        });
    }

});