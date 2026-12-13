const burgerMenu = document.getElementById('burgerMenu');
const mobileMenu = document.getElementById('mobileMenu');
const header = document.querySelector('.header');

function setMenu(open) {
    burgerMenu.classList.toggle('active', open);
    mobileMenu.classList.toggle('active', open);
    burgerMenu.setAttribute('aria-expanded', String(open));
    burgerMenu.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    document.body.style.overflow = open ? 'hidden' : '';
}

burgerMenu.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('active')));

document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('active') && !mobileMenu.contains(e.target) && !burgerMenu.contains(e.target)) {
        setMenu(false);
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) setMenu(false);
});

const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
