// Menu mobile
document.addEventListener('DOMContentLoaded', function () {
    const btn = document.querySelector('.mobile-menu');
    const links = document.querySelector('.nav-links');
    if (!btn || !links) return;

    function setOpen(open) {
        links.classList.toggle('active', open);
        btn.classList.toggle('active', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', () => setOpen(!links.classList.contains('active')));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 768) setOpen(false); });

    // Apparition douce des cartes au défilement
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.service-card, .feature, .steps li').forEach(el => {
            el.classList.add('reveal');
            io.observe(el);
        });
    }
});
