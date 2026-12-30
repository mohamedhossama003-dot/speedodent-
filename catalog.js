/* ============================================================
   CATALOG RENDERER  -  index.html only
   Fills the six category cards from window.SD_CATALOG
   (see catalog-data.js for the product data).

   Uses the same .comp-card / .comp-details visual system as the
   Restorative showcase. Products with an `img` field show a real
   photo; the rest fall back to a clean icon panel.
   ============================================================ */
(function () {
    'use strict';

    const data = window.SD_CATALOG;
    const hostGrid = document.getElementById('productsGrid');
    if (!data || !hostGrid || !window.SD) return;

    const ar = () => window.SD.lang === 'ar';
    const L = pair => (pair && (ar() ? pair.ar : pair.en)) || '';
    const esc = s => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const waDigits = String((window.CONFIG && window.CONFIG.STORE && window.CONFIG.STORE.whatsapp) || '201040931823')
        .replace(/\D/g, '');
    const waIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.668-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

    /* Category artwork: simple line icons on a silver gradient panel */
    const ART = {
        endodontics: '<path d="M12 3.5c2.2-1.7 6.3-1.5 7.3 1.3 1 2.5-.8 4.8-1.9 6.8-.9 1.8-1.3 3.6-1.4 5.5-.1 1.8-.8 3.1-1.8 3.1s-1.4-1.5-1.4-3.3c0-.9-.5-1.4-1.4-1.4s-1.4.5-1.4 1.4c0 1.8-.4 3.3-1.4 3.3s-1.7-1.3-1.8-3.1c-.1-1.9-.5-3.7-1.4-5.5C5.5 9.6 3.7 7.3 4.7 4.8c1-2.8 5.1-3 7.3-1.3z"/><path d="M12 8.4v8.2"/>',
        orthodontics: '<path d="M3.5 10.6h17"/><path d="M5.6 6.2v3.5a2.1 2.1 0 0 0 4.2 0V6.2"/><path d="M14.2 6.2v3.5a2.1 2.1 0 0 0 4.2 0V6.2"/><path d="M12 10.3v9.4"/>',
        implant: '<path d="M12 2.6c3.2 0 5.4 2.3 5.4 5.2 0 2.4-1.5 3.8-2.4 5-.7.9-1 1.5-1 2.6H10c0-1.1-.3-1.7-1-2.6-.9-1.2-2.4-2.6-2.4-5 0-2.9 2.2-5.2 5.4-5.2z"/><path d="M9.2 17.4h5.6M9.7 20.8h4.6"/>',
        prosthetics: '<path d="M12 3.2c1.7 0 2.9.9 2.9 2.2 0 1.2-.8 2-.8 3 0 1.1.9 1.8.9 2.9 0 1.4-1.2 2.4-1.2 4"/><path d="M12 15.3c0 1.7-1.7 2.2-1.7 3.9 0 1.6 1.1 2.9 2.8 2.9"/>',
        'perio-surgery': '<path d="M14.8 3.3a4.6 4.6 0 0 0-6.1 5.8L3.6 14.2a1.9 1.9 0 0 0 2.7 2.7l5.1-5.1a4.6 4.6 0 0 0 5.8-6.1L14.4 8.5l-2.3-.6-.6-2.3 3.3-2.3z"/><path d="M3.9 20.1 6.6 17.4"/>',
        hygiene: '<path d="M12 2.8c3.4 3.6 5.4 6.5 5.4 9a5.4 5.4 0 0 1-10.8 0c0-2.5 2-5.4 5.4-9z"/><path d="M9.3 11.6l2.1 2.1 3.5-3.9"/>'
    };

    function orderLink(product) {
        const name = L(product.name);
        const msg = ar()
            ? 'مرحباً Speedo Dent! مهتم بـ ' + name + '. ممكن تعرفوني السعر والتوفر؟'
            : 'Hello Speedo Dent! I am interested in ' + name + '. Could you tell me the price and availability?';
        return 'https://wa.me/' + waDigits + '?text=' + encodeURIComponent(msg);
    }

    function renderCard(p) {
        const play = data.playbooks[p.kind] || { how: { en: [], ar: [] }, extra: { en: [], ar: [] } };
        const how = (play.how && (ar() ? play.how.ar : play.how.en)) || [];
        const extra = (play.extra && (ar() ? play.extra.ar : play.extra.en)) || [];
        const specs = (p.specs || []).map(L).filter(Boolean);
        const detailsId = 'compDetails-' + p.id;
        const more = window.SD.t('comp.more');
        const orderTxt = window.SD.t('comp.order');
        const howTitle = window.SD.t('amalgam.how');
        const extraTitle = window.SD.t('amalgam.extra');
        const art = ART[p.cat] || ART.hygiene;
        const media = p.img
            ? '<div class="comp-card-media">' +
                '<img class="card-photo" src="' + esc(p.img) + '" ' +
                    'alt="' + esc(L(p.alt) || L(p.name)) + '" loading="lazy" decoding="async">' +
              '</div>'
            : '<div class="comp-card-media comp-art" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" ' +
                    'stroke-linecap="round" stroke-linejoin="round">' + art + '</svg>' +
                '<span class="comp-art-sub">' + esc(window.SD.tr(p.sub)) + '</span>' +
              '</div>';

        return '<article class="comp-card dyn-card" data-comp="' + esc(p.id) + '">' +
            media +
            '<div class="comp-card-body">' +
                '<div class="comp-card-head">' +
                    '<h4>' + esc(L(p.name)) + '</h4>' +
                    '<button type="button" class="comp-more" aria-expanded="false" aria-controls="' + esc(detailsId) + '">' +
                        '<span>' + esc(more) + '</span>' +
                        '<svg class="comp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
                            'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                            '<path d="M6 9l6 6 6-6"/></svg>' +
                    '</button>' +
                    '<a class="comp-order" href="' + esc(orderLink(p)) + '" target="_blank" rel="noopener" ' +
                        'aria-label="' + esc(window.SD.t('aria.wa')) + '">' + waIcon + '<span>' + esc(orderTxt) + '</span></a>' +
                '</div>' +
                '<div class="comp-details" id="' + esc(detailsId) + '">' +
                    '<span class="prod-tag">' + esc(L(p.tag)) + '</span>' +
                    '<p class="amalgam-origin">' + esc(L(p.summary)) + '</p>' +
                    '<h5>' + esc(howTitle) + '</h5>' +
                    '<ul class="omni-list">' + how.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
                    '<h5>' + esc(extraTitle) + '</h5>' +
                    '<ul class="omni-list">' +
                        extra.concat(specs).map(s => '<li>' + esc(s) + '</li>').join('') +
                    '</ul>' +
                '</div>' +
            '</div>' +
        '</article>';
    }

    function render() {
        /* group products by category, then by subcategory in first-seen order */
        const byCat = {};
        data.products.forEach(function (p) {
            if (!byCat[p.cat]) byCat[p.cat] = {};
            if (!byCat[p.cat][p.sub]) byCat[p.cat][p.sub] = [];
            byCat[p.cat][p.sub].push(p);
        });

        Object.keys(byCat).forEach(function (cat) {
            const card = hostGrid.querySelector('.product-card[data-category="' + cat + '"]');
            if (!card) return;

            let box = card.querySelector('[data-catalog-host]');
            if (!box) {
                box = document.createElement('div');
                box.className = 'catalog';
                box.setAttribute('data-catalog-host', cat);
                const noRes = card.querySelector('.no-results');
                card.insertBefore(box, noRes || null);
            }

            /* extend the card's own keywords so search finds every product
               and every subcategory label even while details are collapsed */
            if (!card.dataset.baseKeywords) card.dataset.baseKeywords = card.dataset.keywords || '';
            const extraWords = [];
            Object.keys(byCat[cat]).forEach(function (sub) {
                byCat[cat][sub].forEach(function (p) {
                    extraWords.push(sub, L(p.name), p.keywords || '');
                });
            });
            card.dataset.keywords = (card.dataset.baseKeywords + ' ' + extraWords.join(' ')).trim();

            box.innerHTML = Object.keys(byCat[cat]).map(function (sub) {
                const items = byCat[cat][sub].map(renderCard).join('');
                return '<div class="cat-band">' +
                    '<h4 class="cat-band-title">' + esc(window.SD.tr(sub)) + '</h4>' +
                    '<div class="cat-row">' + items + '</div>' +
                '</div>';
            }).join('');
        });

        if (typeof window.filterProducts === 'function') window.filterProducts();
        if (typeof window.syncCategoryUI === 'function') window.syncCategoryUI();
    }

    /* delegated Details toggle: survives re-rendering on a language switch */
    hostGrid.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-catalog-host] .comp-more');
        if (!btn) return;
        const card = btn.closest('.comp-card');
        if (!card) return;
        const open = card.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        const label = btn.querySelector('[data-i18n], span');
        if (label) label.textContent = window.SD.t(open ? 'comp.less' : 'comp.more');
    });

    /* ---- Category hero slideshows (uses product photos for that category) ---- */
    function initCategoryHeroes() {
        const hosts = document.querySelectorAll('[data-hero-cat]');
        if (!hosts.length) return;
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        hosts.forEach(function (host) {
            if (host.dataset.ready) return;
            const cat = host.getAttribute('data-hero-cat');
            const imgs = [];
            const seen = {};
            (data.products || []).forEach(function (p) {
                if (p.cat === cat && p.img && !seen[p.img]) {
                    seen[p.img] = true;
                    imgs.push(p.img);
                }
            });
            if (!imgs.length) return;
            host.dataset.ready = '1';
            const slides = imgs.map(function (src, i) {
                const d = document.createElement('div');
                d.className = 'endo-hero-slide' + (i === 0 ? ' is-active' : '');
                d.style.backgroundImage = "url('" + src.replace(/'/g, "\\'") + "')";
                host.appendChild(d);
                return d;
            });
            imgs.forEach(function (src) { const im = new Image(); im.src = src; });
            if (slides.length < 2 || reduce) return;
            let idx = 0;
            setInterval(function () {
                slides[idx].classList.remove('is-active');
                idx = (idx + 1) % slides.length;
                slides[idx].classList.add('is-active');
            }, 2600);
        });
    }

    render();
    initCategoryHeroes();
    document.addEventListener('sd:langchange', render);
}());
