/* ============================================
   PORTFOLIO — script.js
   Santiago Cárdenas
   ============================================ */

// ---- Cursor personalizado ----
var cursor      = document.getElementById('cursor');
var cursorTrail = document.getElementById('cursor-trail');
var mouseX = 0, mouseY = 0;
var trailX = 0, trailY = 0;

document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
});

// Trail suavizado
(function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
})();

// ---- Navbar scroll ----
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- Hero: activar animación del título al cargar ----
window.addEventListener('load', function () {
    setTimeout(function () {
        var hero = document.getElementById('hero');
        if (hero) hero.classList.add('visible');
    }, 200);
});

// ---- Scroll Reveal genérico ----
function initReveal() {
    // Elementos con clase .reveal
    var revealEls = document.querySelectorAll('.reveal');
    // Cards de proyectos
    var cards = document.querySelectorAll('.project-card');
    // About grid children
    var aboutChildren = document.querySelectorAll('.about-grid > div');
    // Contact items
    var contactItems = document.querySelectorAll('.contact-item');

    aboutChildren.forEach(function (el) { el.classList.add('reveal'); });
    contactItems.forEach(function (el)  { el.classList.add('reveal'); });

    var allObserved = document.querySelectorAll('.reveal, .project-card');

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                // Pequeño delay escalonado basado en posición
                var delay = 0;
                if (entry.target.classList.contains('contact-item')) {
                    var siblings = Array.from(entry.target.parentNode.children);
                    delay = siblings.indexOf(entry.target) * 100;
                }
                setTimeout(function () {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    allObserved.forEach(function (el) { observer.observe(el); });
}

// ---- Galería 3D: cambiar imagen principal ----
function cambiarImagen(src) {
    var grande = document.getElementById('imagenGrande');
    if (!grande) return;

    // Fade
    grande.style.opacity = '0';
    grande.style.transition = 'opacity .25s ease';
    setTimeout(function () {
        grande.src = src;
        grande.style.opacity = '1';
    }, 250);

    // Actualizar thumb activo
    document.querySelectorAll('.thumb').forEach(function (t) {
        t.classList.toggle('active', t.src === src || t.getAttribute('src') === src);
    });
}

// ---- Inicializar ----
document.addEventListener('DOMContentLoaded', function () {
    initReveal();
});