(function() {
    'use strict';

    var header = document.getElementById('header');
    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));

    /* Тень у шапки при прокрутке */
    function onScroll() {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Мобильное меню */
    function setMenu(open) {
        nav.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }

    burger.addEventListener('click', function() {
        setMenu(!nav.classList.contains('is-open'));
    });

    links.forEach(function(link) {
        link.addEventListener('click', function() {
            setMenu(false);
        });
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            setMenu(false);
        }
    });

    /* Подсветка текущего раздела в навигации */
    var sections = links
        .map(function(link) {
            return document.querySelector(link.getAttribute('href'));
        })
        .filter(Boolean);

    function updateActive() {
        var current = null;
        var line = window.scrollY + header.offsetHeight + 120;
        sections.forEach(function(section) {
            if (section.offsetTop <= line) {
                current = section.id;
            }
        });
        links.forEach(function(link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + current);
        });
    }
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();

    /* Фото: блок показывается только если картинка действительно загрузилась */
    document.querySelectorAll('.photo').forEach(function(photo) {
        var img = photo.querySelector('img');
        if (!img) {
            return;
        }

        function ok() {
            photo.classList.add('is-filled');
            photo.classList.remove('is-broken');
        }

        function fail() {
            photo.classList.add('is-broken');
            photo.classList.remove('is-filled');
        }
        if (img.complete) {
            if (img.naturalWidth > 0) { ok(); } else { fail(); }
        } else {
            img.addEventListener('load', ok);
            img.addEventListener('error', fail);
        }
    });
})();