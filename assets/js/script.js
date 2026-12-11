document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Respect "reduce motion": don't autoplay looping videos.
    if (reduceMotion) {
        document.querySelectorAll('video[autoplay]').forEach((v) => {
            v.removeAttribute('autoplay');
            v.pause();
        });
    }

    /* ---------- lightbox: any element with data-lightbox ---------- */
    const dialog = document.getElementById('lightbox');
    const dialogTitle = document.getElementById('lightboxTitle');
    const dialogBody = document.getElementById('lightboxBody');

    function youtubeEmbed(id, title) {
        const frag = document.createDocumentFragment();
        const wrap = document.createElement('div');
        wrap.className = 'yt';
        const f = document.createElement('iframe');
        f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
        f.title = title || 'Video';
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.allowFullscreen = true;
        f.referrerPolicy = 'strict-origin-when-cross-origin';
        wrap.append(f);
        const fallback = document.createElement('a');
        fallback.className = 'lightbox__fallback';
        fallback.href = `https://www.youtube.com/watch?v=${id}`;
        fallback.target = '_blank';
        fallback.rel = 'noopener';
        fallback.textContent = 'Video not playing? Watch on YouTube';
        frag.append(wrap, fallback);
        return frag;
    }

    function openLightbox(el) {
        const { type, src, title, youtubeId } = el.dataset;
        dialogTitle.textContent = title || '';
        dialogBody.replaceChildren();

        if (type === 'video') {
            const v = document.createElement('video');
            Object.assign(v, { src, controls: true, autoplay: true, muted: true, loop: true, playsInline: true });
            dialogBody.append(v);
        } else if (type === 'youtube') {
            dialogBody.append(youtubeEmbed(youtubeId, title));
        } else {
            const img = document.createElement('img');
            img.src = src;
            img.alt = title || '';
            dialogBody.append(img);
        }
        dialog.showModal();
    }

    document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-lightbox]');
        if (el) openLightbox(el);
    });

    if (dialog) {
        dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
        dialog.addEventListener('close', () => dialogBody.replaceChildren()); // stops video/audio
    }

    /* ---------- creative page: art filters ---------- */
    const filterButtons = document.querySelectorAll('.filter');
    const artItems = document.querySelectorAll('.art-grid > li');
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            artItems.forEach((li) => {
                li.hidden = !(filter === 'all' || li.dataset.category === filter);
            });
        });
    });

    /* ---------- section nav: highlight the section in view ---------- */
    const navLinks = Array.from(document.querySelectorAll('.page-nav a[href^="#"]'));
    const sections = navLinks
        .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
        .filter(Boolean);

    if (sections.length) {
        const navList = document.querySelector('.page-nav ul');
        const setActive = (id) => {
            navLinks.forEach((a) => {
                if (a.getAttribute('href') === '#' + id) {
                    a.setAttribute('aria-current', 'true');
                    // On small screens the nav is a horizontal bar: keep the current item in view.
                    if (navList && navList.scrollWidth > navList.clientWidth) {
                        const left = a.offsetLeft - (navList.clientWidth - a.offsetWidth) / 2;
                        navList.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
                    }
                } else {
                    a.removeAttribute('aria-current');
                }
            });
        };
        let current = null;
        const update = () => {
            const line = window.innerHeight * 0.3;
            let id = sections[0].id;
            sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) id = s.id; });
            // At the very bottom, the last section is the one being read.
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                id = sections[sections.length - 1].id;
            }
            if (id !== current) { current = id; setActive(id); }
        };
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) { ticking = true; requestAnimationFrame(() => { update(); ticking = false; }); }
        }, { passive: true });
        window.addEventListener('resize', update);
        update();
    }
});