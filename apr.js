document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('header');

    if (!header) {
        console.error('No se ha encontrado el header');
        return;
    }

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {

        const currentScrollY = window.scrollY;

        if (currentScrollY <= 80) {
            header.classList.remove('header-hidden');
        }
        else if (currentScrollY > lastScrollY) {
            // Bajamos
            header.classList.add('header-hidden');
        }
        else {
            // Subimos
            header.classList.remove('header-hidden');
        }
        if (currentScrollY > 80) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
        lastScrollY = currentScrollY;

    }, { passive: true });

});