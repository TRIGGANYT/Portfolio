// toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

//scroll sections
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active')
            });
            // active sections for animation on scroll
            sec.classList.add('show-animate');
        }
        // animation that repeats on scroll
        else {
            sec.classList.remove('show-animate');
        }
    });

    // sticky header
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    /* remoove toggle icon and navbar when click navbar links (scroll) */
    menuIcon.classList.remove('bx-x')
    navbar.classList.remove('active')
}

//Projects slider Logik
(function() {
    const projectSlider = document.querySelector('.projects-slider');
    if (!projectSlider) return;

    const slidesWrap = projectSlider.querySelector('.slides');
    const slides = Array.from(slidesWrap.querySelectorAll('.slide'));
    const previouseProjectBtn = projectSlider.querySelector('.slider-btn.prev');
    const nextProjectBtn = projectSlider.querySelector('.slider-btn.next');
    const thumbnailDot = Array.from(projectSlider.querySelectorAll('.thumb'));

    let current = 0;
    let autoplay = true;
    let interval = 5000; // wechselt alle 5 Sekunden
    let timer = null;

    function goTo(index) {
        current = (index + slides.length) % slides.length;
        const offset = -current * 100;
        slidesWrap.style.transform = `translateX(${offset}%)`;
        thumbnailDot.forEach(t => t.setAttribute('aria-selected', 'false'));
        const activeThumb = thumbnailDot[current];
        if (activeThumb) activeThumb.setAttribute('aria-selected', 'true');
        // lazy-load img in current slide
        const img = slides[current].querySelector('img.lazy');
        if (img && img.dataset.src && !img.src) img.src = img.dataset.src;
    }

    function next() { goTo(current + 1) }
    function previouse() { goTo(current - 1) }

    function start() {
        stop();
        if (autoplay) timer = setInterval(next, interval);
    }

    function stop() { if (timer) { clearInterval(timer); timer = null } }

    // attach events
    nextProjectBtn && nextProjectBtn.addEventListener('click', () => { next(); start(); });
    previouseProjectBtn && previouseProjectBtn.addEventListener('click', () => { previouse(); start(); });

    thumbnailDot.forEach(t => {
        t.addEventListener('click', () => {
            const i = parseInt(t.dataset.index, 10);
            goTo(i);
            start();
        });
    });

    // keyboard support
    projectSlider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { previouse(); start(); }
        if (e.key === 'ArrowRight') { next(); start(); }
    });

    // pause on hover/focus
    projectSlider.addEventListener('mouseenter', stop);
    projectSlider.addEventListener('mouseleave', start);
    projectSlider.addEventListener('focusin', stop);
    projectSlider.addEventListener('focusout', start);

    // Wenn ich auf den Kreis klicke wechselt es zum dazugehörigen Bild
    thumbnailDot.forEach((t, i) => {
        t.classList.add('thumb--dot');
        t.setAttribute('aria-selected', 'false');
    });

    // initialize: lazy-load first image and go to index 0
    const firstImg = slides[0].querySelector('img.lazy');
    if (firstImg && firstImg.dataset.src) firstImg.src = firstImg.dataset.src;
    goTo(0);
    start();
})();
