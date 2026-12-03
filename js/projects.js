/* =====================================================================
   PROJECTS — rendering for index.html (#portfolio), projects.html and
   project.html. Requires js/projects-data.js to be loaded first.
   ===================================================================== */
(function() {
    'use strict';

    const page = document.body.dataset.page; // 'projects' | 'project' | undefined (home)

    /* ---------------- card markup ---------------- */
    // cover image, or an icon placeholder when the project has no screenshots yet
    function coverHTML(p, alt) {
        if (p.cover) return `<img src="${pfImg(p, p.cover)}" alt="${alt}" loading="lazy">`;
        return `<div class="pfph"><i class="${p.icon || 'fas fa-code'}"></i><span>${p.title}</span></div>`;
    }

    function cardHTML(p, colClass) {
        const tags = p.tools.slice(0, 3).map(t => `<span class="pftag">${t}</span>`).join('');
        const n = pfCount(p);
        const meta = n ? `${n} screen${n > 1 ? 's' : ''}` : (p.year || '');
        // card opens the live site in a new tab; without a url it is not clickable
        const open = p.url ?
            `<a class="prcard" href="${p.url}" target="_blank" rel="noopener">` :
            `<div class="prcard nolink">`;
        const close = p.url ? '</a>' : '</div>';
        const go = p.url ?
            `<span class="go">Visit website <i class="fas fa-arrow-up-right-from-square"></i></span>` :
            `<span class="go">Link coming soon</span>`;
        return `
        <div class="${colClass} pfi" data-cat="${p.category}">
            ${open}
                <div class="pfimgbox">
                    ${coverHTML(p, p.title)}
                    ${p.highlight ? '<span class="pfbadge"><i class="fas fa-bolt"></i> Payments</span>' : ''}
                    <div class="pfov"></div>
                    ${p.url ? '<div class="pfxp"><i class="fas fa-arrow-up-right-from-square"></i></div>' : ''}
                </div>
                <div class="pfbody">
                    <div class="pfcat">${PROJECT_CATEGORIES[p.category]}</div>
                    <h3 class="pfttl">${p.title}</h3>
                    <p class="pfsub">${p.subtitle}</p>
                    ${p.highlight ? `<div class="pfhl"><i class="fas fa-credit-card"></i>${p.highlight}</div>` : ''}
                    <div class="pftags">${tags}</div>
                    <div class="prmeta">
                        <span class="pfcount">${meta}</span>
                        ${go}
                    </div>
                </div>
            ${close}
        </div>`;
    }

    function filterButtons(holder, counts) {
        let html = `<button class="pfbtn on" data-pf="all">All <span class="pfn">${PROJECTS.length}</span></button>`;
        Object.keys(PROJECT_CATEGORIES).forEach(k => {
            if (counts[k]) html += `<button class="pfbtn" data-pf="${k}">${PROJECT_CATEGORIES[k]} <span class="pfn">${counts[k]}</span></button>`;
        });
        holder.innerHTML = html;
        if (holder.dataset.slider) return;
        holder.dataset.slider = '1';
        // mobile slider: bring the tapped chip into view, drop the edge fade at the end
        const edge = () => holder.classList.toggle('at-end', holder.scrollLeft + holder.clientWidth >= holder.scrollWidth - 4);
        holder.addEventListener('scroll', edge, { passive: true });
        window.addEventListener('resize', edge);
        edge();
        holder.addEventListener('click', e => {
            const b = e.target.closest('.pfbtn');
            if (b && holder.scrollWidth > holder.clientWidth) {
                const dx = b.getBoundingClientRect().left - holder.getBoundingClientRect().left;
                holder.scrollTo({ left: holder.scrollLeft + dx - 8, behavior: 'smooth' });
            }
        });
    }

    /* ---------------- home page ---------------- */
    function renderHome() {
        const grid = document.getElementById('pfGrid');
        if (!grid) return;
        grid.innerHTML = PROJECTS.map(p => cardHTML(p, 'col-6 col-lg-4')).join('');
        // project counters in the hero and about section always match the data
        document.querySelectorAll('[data-projects]').forEach(el => el.dataset.count = PROJECTS.length);
        const counts = {};
        PROJECTS.forEach(p => counts[p.category] = (counts[p.category] || 0) + 1);
        const f = document.getElementById('pfFilter');
        if (!f) return;
        filterButtons(f, counts);
        f.addEventListener('click', e => {
            const b = e.target.closest('.pfbtn');
            if (!b) return;
            f.querySelectorAll('.pfbtn').forEach(x => x.classList.toggle('on', x === b));
            const cat = b.dataset.pf;
            grid.querySelectorAll('.pfi').forEach(el => {
                const show = cat === 'all' || el.dataset.cat === cat;
                el.style.display = show ? '' : 'none';
                if (show && window.gsap) gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .3, ease: 'power3.out' });
            });
            if (window.ScrollTrigger) ScrollTrigger.refresh();
        });
    }

    /* ---------------- listing page ---------------- */
    function renderList() {
        const wrap = document.getElementById('plistWrap');
        const filt = document.getElementById('plistFilter');
        const counts = {};
        PROJECTS.forEach(p => counts[p.category] = (counts[p.category] || 0) + 1);
        filterButtons(filt, counts);

        const stats = document.getElementById('pStats');
        if (stats) {
            const techs = new Set(PROJECTS.flatMap(p => p.tools)).size;
            stats.innerHTML = `
                <div class="pstat"><b>${PROJECTS.length}</b><span>Projects</span></div>
                <div class="pstat"><b>${Object.keys(counts).length}</b><span>Categories</span></div>
                <div class="pstat"><b>${techs}</b><span>Technologies</span></div>`;
        }

        wrap.innerHTML = Object.keys(PROJECT_CATEGORIES).filter(k => counts[k]).map(k => `
            <div class="pcatsec" data-sec="${k}">
                <div class="pcathead"><h2>${PROJECT_CATEGORIES[k]}</h2><span>${String(counts[k]).padStart(2, '0')} project${counts[k] > 1 ? 's' : ''}</span></div>
                <div class="row g-4">
                    ${PROJECTS.filter(p => p.category === k).map(p => cardHTML(p, 'col-6 col-lg-4')).join('')}
                </div>            </div>`).join('');

        filt.addEventListener('click', e => {
            const b = e.target.closest('.pfbtn');
            if (!b) return;
            filt.querySelectorAll('.pfbtn').forEach(x => x.classList.toggle('on', x === b));
            const f = b.dataset.pf;
            wrap.querySelectorAll('.pcatsec').forEach(s => {
                s.style.display = (f === 'all' || s.dataset.sec === f) ? '' : 'none';
            });
        });

        // deep link: projects.html#brand
        const hash = location.hash.slice(1);
        if (PROJECT_CATEGORIES[hash]) {
            const b = filt.querySelector(`[data-pf="${hash}"]`);
            if (b) b.click();
        }
    }

    /* ---------------- detail page ---------------- */
    function renderDetail() {
        const id = new URLSearchParams(location.search).get('id');
        const idx = PROJECTS.findIndex(p => p.id === id);
        const main = document.getElementById('pdMain');

        if (idx < 0) {
            main.innerHTML = `
                <section class="pdmissing"><div class="container">
                    <div class="stag" style="margin:0 auto 13px">404</div>
                    <h1 class="stitle">Project not <em>found</em></h1>
                    <p class="sdesc mx-auto mb-4">The project you're looking for doesn't exist or has moved.</p>
                    <a href="projects.html" class="btd">Browse all projects <i class="fas fa-arrow-right"></i></a>
                </div></section>`;
            return;
        }

        const p = PROJECTS[idx];
        const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
        const next = PROJECTS[(idx + 1) % PROJECTS.length];
        document.title = `${p.title} | Prasanth M`;

        const row = (lbl, val) => val ? `<div class="pdrow"><div class="pdlbl">${lbl}</div>${val}</div>` : '';
        const chips = arr => `<div class="pdchips">${arr.map(t => `<span class="pftag">${t}</span>`).join('')}</div>`;

        const gallery = [];
        const sectionsHTML = (p.sections || []).map(s => {
            const items = s.items.map(it => {
                const i = gallery.length;
                gallery.push({ src: pfImg(p, it.src), caption: it.caption || `${p.title}: ${s.title}` });
                return `
                <button type="button" class="gitem" data-i="${i}" aria-label="Open image ${i + 1}">
                    <span class="gimg"><img src="${pfImg(p, it.src)}" alt="${it.caption || p.title + ' ' + s.title}" loading="lazy"></span>
                    <span class="zm"><i class="fas fa-expand-alt"></i></span>
                    ${it.caption ? `<figcaption>${it.caption}</figcaption>` : ''}
                </button>`;
            }).join('');
            return `
            <div class="pdsec">
                <div class="pdsechead"><h3>${s.title}</h3><span class="ln"></span><span class="ct">${s.items.length} screen${s.items.length > 1 ? 's' : ''}</span></div>
                <div class="masonry${s.items.length === 1 ? ' one' : ''}">${items}</div>
            </div>`;
        }).join('');

        main.innerHTML = `
        <section class="phero">
            <div class="hwm">${p.title.split(' ')[0].toUpperCase()}</div>
            <div class="container position-relative" style="z-index:2">
                <div class="crumbs">
                    <a href="index.html">Home</a><i class="fas fa-chevron-right"></i>
                    <a href="projects.html">Projects</a><i class="fas fa-chevron-right"></i>
                    <a href="projects.html#${p.category}">${PROJECT_CATEGORIES[p.category]}</a>
                </div>
                <div class="stag">${PROJECT_CATEGORIES[p.category]}</div>
                <h1 class="phttl">${p.title}</h1>
                <p class="phsub">${p.subtitle}</p>
            </div>
        </section>

        <section class="pdinfo" style="padding-top:0">
            <div class="container">
                ${p.cover ? `<div class="pdcover mb-5"><img src="${pfImg(p, p.cover)}" alt="${p.title}"></div>` : ''}
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="stag">Overview</div>
                        <p class="pdlead">${p.summary}</p>
                        <div class="pdtext">${p.details.map(d => `<p>${d}</p>`).join('')}</div>
                    </div>
                    <div class="col-lg-4">
                        <aside class="pdside">
                            ${row('Project', `<div class="pdval">${p.client}</div>`)}
                            ${row('Category', `<div class="pdval">${PROJECT_CATEGORIES[p.category]}</div>`)}
                            ${p.year ? row('Timeline', `<div class="pdval">${p.year}</div>`) : ''}
                            ${row('Tech Stack', chips(p.tools))}
                            ${row('Features', chips(p.deliverables))}
                            ${p.palette && p.palette.length ? row('Colour Palette', `<div class="pdswatch">${p.palette.map(c => `<span style="background:${c}" title="${c}"></span>`).join('')}</div>`) : ''}
                        </aside>
                    </div>
                </div>
            </div>
        </section>

        ${sectionsHTML ? `<section class="pdgal">
            <div class="container">
                <div class="stag">Screens</div>
                <h2 class="stitle mb-5">Project <em>Gallery</em></h2>
                ${sectionsHTML}
            </div>
        </section>` : ''}

        <section class="pdnav">
            <div class="container">
                <div class="pdnavgrid">
                    <a class="pdnavlink" href="project.html?id=${prev.id}">
                        ${prev.cover ? `<img src="${pfImg(prev, prev.cover)}" alt="">` : ''}
                        <div><small><i class="fas fa-arrow-left"></i> Previous</small><b>${prev.title}</b></div>
                    </a>
                    <a class="pdnavlink nx" href="project.html?id=${next.id}">
                        ${next.cover ? `<img src="${pfImg(next, next.cover)}" alt="">` : ''}
                        <div><small>Next <i class="fas fa-arrow-right"></i></small><b>${next.title}</b></div>
                    </a>
                </div>
                <div class="text-center mt-5"><a href="projects.html" class="bto"><i class="fas fa-th-large"></i> All Projects</a></div>
            </div>
        </section>`;

        initLightbox(gallery);
    }

    /* ---------------- lightbox ---------------- */
    function initLightbox(items) {
        const lb = document.createElement('div');
        lb.id = 'lbx';
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.innerHTML = `
            <button class="lbbtn lbx-close" aria-label="Close"><i class="fas fa-times"></i></button>
            <button class="lbbtn lbx-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
            <div class="lbstage"><img alt=""></div>
            <button class="lbbtn lbx-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
            <div class="lbcap"></div>`;
        document.body.appendChild(lb);
        const img = lb.querySelector('img'),
            cap = lb.querySelector('.lbcap');
        let cur = 0;

        function show(i) {
            cur = (i + items.length) % items.length;
            img.classList.add('ld');
            img.onload = () => img.classList.remove('ld');
            img.src = items[cur].src;
            if (img.complete) img.classList.remove('ld');
            img.alt = items[cur].caption;
            cap.textContent = `${cur + 1} / ${items.length}  ·  ${items[cur].caption}`;
        }

        // scroll lock: html is the scroll container on this site (style.css sets
        // overflow-x on html), so locking body alone isn't enough
        const html = document.documentElement;
        let lastFocus = null;

        function lockScroll() {
            const sbw = window.innerWidth - html.clientWidth; // avoid layout jump when the scrollbar disappears
            html.classList.add('lb-open');
            document.body.classList.add('lb-open');
            if (sbw > 0) document.body.style.paddingRight = sbw + 'px';
        }

        function unlockScroll() {
            html.classList.remove('lb-open');
            document.body.classList.remove('lb-open');
            document.body.style.paddingRight = '';
        }

        function open(i) {
            lastFocus = document.activeElement;
            show(i);
            lb.classList.add('on');
            lockScroll();
            lb.querySelector('.lbx-close').focus({ preventScroll: true });
        }

        function close() {
            lb.classList.remove('on');
            unlockScroll();
            if (lastFocus) lastFocus.focus({ preventScroll: true });
        }
        // block wheel / touch scrolling from reaching the page behind
        lb.addEventListener('wheel', e => e.preventDefault(), { passive: false });
        lb.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
        const nav = items.length > 1;
        lb.querySelector('.lbx-prev').style.display = nav ? '' : 'none';
        lb.querySelector('.lbx-next').style.display = nav ? '' : 'none';
        lb.querySelector('.lbx-close').addEventListener('click', close);
        lb.querySelector('.lbx-prev').addEventListener('click', () => show(cur - 1));
        lb.querySelector('.lbx-next').addEventListener('click', () => show(cur + 1));
        lb.addEventListener('click', e => {
            if (e.target === lb) close();
        });
        document.addEventListener('keydown', e => {
            if (!lb.classList.contains('on')) return;
            // keys that would scroll the page behind the popup
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) e.preventDefault();
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowLeft' && nav) show(cur - 1);
            if (e.key === 'ArrowRight' && nav) show(cur + 1);
        });
        let tx = null;
        lb.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
        lb.addEventListener('touchend', e => {
            if (tx === null || !nav) return;
            const dx = e.changedTouches[0].clientX - tx;
            if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
            tx = null;
        });
        document.querySelectorAll('.gitem').forEach(el => el.addEventListener('click', () => open(+el.dataset.i)));
    }

    /* ---------------- shared UI for inner pages ---------------- */
    function commonUI() {
        // cursor
        const cO = document.getElementById('cO'),
            cI = document.getElementById('cI');
        if (cO && cI) {
            let mX = 0, mY = 0, oX = 0, oY = 0;
            document.addEventListener('mousemove', e => {
                mX = e.clientX;
                mY = e.clientY;
                cI.style.left = mX + 'px';
                cI.style.top = mY + 'px';
            });
            (function loop() {
                oX += (mX - oX) * .1;
                oY += (mY - oY) * .1;
                cO.style.left = oX + 'px';
                cO.style.top = oY + 'px';
                requestAnimationFrame(loop);
            })();
            document.addEventListener('mousedown', () => cO.classList.add('clk'));
            document.addEventListener('mouseup', () => cO.classList.remove('clk'));
            document.addEventListener('mouseover', e => {
                cO.classList.toggle('hov', !!e.target.closest('a,button,.prcard,.gitem'));
            });
        }

        // navbar + back to top
        const nav = document.getElementById('nav'),
            btt = document.getElementById('btt');
        const onScroll = () => {
            const st = window.scrollY;
            nav && nav.classList.toggle('stuck', st > 60);
            btt && btt.classList.toggle('on', st > 300);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        btt && btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // mobile menu
        const mob = document.getElementById('mob');
        document.getElementById('hamBtn')?.addEventListener('click', () => {
            mob.classList.add('on');
            document.body.classList.add('menu-open');
        });
        document.querySelectorAll('#mobX, #mob a').forEach(el => el.addEventListener('click', () => {
            mob.classList.remove('on');
            document.body.classList.remove('menu-open');
        }));

        // theme (shares the key with main.js)
        const ico = document.getElementById('thIco');
        let theme = 'light';
        try { theme = localStorage.getItem('arTh') || 'light'; } catch (e) {}
        const setTheme = t => {
            theme = t;
            document.documentElement.setAttribute('data-theme', t);
            try { localStorage.setItem('arTh', t); } catch (e) {}
            if (ico) ico.className = 'fas ' + (t === 'dark' ? 'fa-moon' : 'fa-sun');
        };
        setTheme(theme);
        document.getElementById('thBtn')?.addEventListener('click', () => setTheme(theme === 'light' ? 'dark' : 'light'));
    }

    function animateIn() {
        if (!window.gsap) return;
        if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
        gsap.from('.phero .crumbs, .phero .stag, .phero .phttl, .phero .phsub, .pstats', {
            y: 20, opacity: 0, duration: .45, ease: 'power3.out', stagger: .04
        });
    }

    // Reveal on scroll. IntersectionObserver is immune to layout shifts from lazy images.
    function reveal() {
        const els = document.querySelectorAll('.prcard, .gitem, .pdcover');
        if (!('IntersectionObserver' in window)) return;
        els.forEach(el => el.classList.add('rv'));
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    io.unobserve(en.target);
                }
            });
        }, { rootMargin: '0px 0px 5% 0px' });
        els.forEach(el => io.observe(el));
    }

    /* ---------------- boot ---------------- */
    if (page === 'projects') {
        commonUI();
        renderList();
        animateIn();
        reveal();
    } else if (page === 'project') {
        commonUI();
        renderDetail();
        animateIn();
        reveal();
    } else {
        renderHome(); // main.js handles the rest on the home page
    }
})();
