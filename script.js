const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const models = [
    { no: '01', name: 'Aira Sen', cat: 'Women / Editorial', height: '178 CM', shoe: '39', hair: 'Dark', eyes: 'Brown', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=82' },
    { no: '02', name: 'Lena Mori', cat: 'Women / Runway', height: '181 CM', shoe: '40', hair: 'Black', eyes: 'Hazel', img: 'https://images.unsplash.com/photo-1509868918748-a554ad25f858?auto=format&fit=crop&w=900&q=82' },
    { no: '03', name: 'Maya Kapoor', cat: 'Women / Beauty', height: '176 CM', shoe: '38', hair: 'Brown', eyes: 'Brown', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=82' },
    { no: '04', name: 'Arjun Rao', cat: 'Men / Editorial', height: '188 CM', shoe: '44', hair: 'Black', eyes: 'Brown', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=82' },
    { no: '05', name: 'Noah Reed', cat: 'Men / Commercial', height: '186 CM', shoe: '43', hair: 'Blond', eyes: 'Blue', img: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=82' },
    { no: '06', name: 'Zara Khan', cat: 'New Face', height: '174 CM', shoe: '38', hair: 'Dark', eyes: 'Green', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=82' },
    { no: '07', name: 'Elio Voss', cat: 'Men / Runway', height: '190 CM', shoe: '45', hair: 'Brown', eyes: 'Grey', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=82' },
    { no: '08', name: 'Inez Vale', cat: 'Women / Fashion', height: '179 CM', shoe: '39', hair: 'Auburn', eyes: 'Amber', img: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=900&q=82' }
];
const runwayImages = ['photo-1515886657613-9f3515b0c78f', 'photo-1483985988355-763728e1935b', 'photo-1529139574466-a303027c1d8b', 'photo-1503342217505-b0a15ec3261c', 'photo-1519741497674-611481863552'];
let lenis;

function initPreloader() { 
    if (prefersReduced) { 
        const preloader = document.querySelector('.preloader'); 
        if (preloader) preloader.remove(); 
        return; 
    } 
    if (lenis) lenis.stop(); 
    const words = ['CASTING', 'FITTING', 'RUNWAY', 'EDITORIAL', 'REVEAL']; 
    const word = document.querySelector('.preloader__word'); 
    let i = 0; 
    const int = setInterval(() => { word.textContent = words[i++ % words.length] }, 330); 
    const tl = gsap.timeline({ 
        onComplete() { 
            clearInterval(int); 
            document.querySelector('.preloader').remove(); 
            initHero(); 
            if (lenis) lenis.start(); 
        } 
    }); 
    tl.to('.preloader__bar span', { width: '100%', duration: 2.2, ease: 'power2.inOut' })
      .to('.preloader__brand', { y: -120, opacity: 0, duration: .7 }, '-=.1')
      .to('.preloader__season,.preloader__word', { y: 80, opacity: 0, duration: .6 }, '<')
      .to('.preloader__split--left', { xPercent: -100, duration: .9, ease: 'expo.inOut' }, '<.1')
      .to('.preloader__split--right', { xPercent: 100, duration: .9, ease: 'expo.inOut' }, '<'); 
}

function initCursor() { 
    const c = document.querySelector('.cursor');
    if (!c) return () => {};
    const label = c.querySelector('span'); 
    let x = 0, y = 0, cx = 0, cy = 0; 
    
    const onMouseMove = e => { x = e.clientX; y = e.clientY };
    window.addEventListener('mousemove', onMouseMove, { passive: true }); 
    
    const tick = () => { 
        cx += (x - cx) * .18; 
        cy += (y - cy) * .18; 
        gsap.set(c, { x: cx, y: cy }) 
    };
    gsap.ticker.add(tick); 
    
    const onMouseOver = e => { 
        const t = e.target.closest('[data-cursor],a,button,.model-row,.image-hover'); 
        if (!t) return; 
        label.textContent = t.dataset.cursor || (t.classList.contains('model-row') ? 'VIEW' : 'MENU'); 
        c.classList.add('is-large');
    }; 
    const onMouseOut = e => { 
        if (e.target.closest('[data-cursor],a,button,.model-row,.image-hover')) c.classList.remove('is-large');
    }; 
    document.addEventListener('mouseover', onMouseOver); 
    document.addEventListener('mouseout', onMouseOut); 
    
    return () => {
        window.removeEventListener('mousemove', onMouseMove);
        gsap.ticker.remove(tick);
        document.removeEventListener('mouseover', onMouseOver);
        document.removeEventListener('mouseout', onMouseOut);
        c.classList.remove('is-large');
        gsap.set(c, { clearProps: 'all' });
    };
}

function initSmoothScroll() { 
    if (prefersReduced || !window.Lenis) return; 
    lenis = new Lenis({ 
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 2.0,
    }); 
    lenis.on('scroll', ScrollTrigger.update); 
    gsap.ticker.add((time) => { 
        lenis.raf(time * 1000); 
    }); 
    gsap.ticker.lagSmoothing(0); 
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => { 
        anchor.addEventListener('click', function (e) { 
            e.preventDefault(); 
            try {
                const target = document.querySelector(this.getAttribute('href')); 
                if (target) { 
                    lenis.scrollTo(target, { 
                        duration: 1.2, 
                        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) 
                    }); 
                } 
            } catch (err) {
                console.warn('Invalid scroll target:', err);
            }
        }); 
    }); 
}

function initNavigation() { 
    const menu = document.querySelector('.menu-overlay'), toggle = document.querySelector('.menu-toggle'), close = document.querySelector('.menu-close'), img = document.querySelector('.menu-image'); 
    const open = () => { 
        menu.classList.add('is-open'); 
        toggle.setAttribute('aria-expanded', 'true'); 
        menu.setAttribute('aria-hidden', 'false'); 
        gsap.to(menu, { clipPath: 'inset(0 0 0% 0)', duration: .8, ease: 'expo.inOut' }); 
        if (lenis) lenis.stop(); 
    }; 
    const shut = () => { 
        toggle.setAttribute('aria-expanded', 'false'); 
        menu.setAttribute('aria-hidden', 'true'); 
        if (lenis) lenis.start(); 
        gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease: 'expo.inOut', onComplete: () => menu.classList.remove('is-open') }); 
    }; 
    toggle.addEventListener('click', open); 
    close.addEventListener('click', shut); 
    menu.querySelectorAll('a').forEach(a => { 
        a.addEventListener('mouseenter', () => { img.src = a.dataset.image }); 
        a.addEventListener('click', shut) 
    }); 
}

function initHero() { 
    if (prefersReduced) return; 
    gsap.timeline()
        .to('.site-nav', { opacity: 1, duration: .5 })
        .from('.hero__image img', { scale: 1.08, duration: 1.6, ease: 'power3.out' }, 0)
        .from('.hero__title', { y: 160, opacity: 0, duration: 1.2, ease: 'expo.out' }, .25)
        .from('.hero__vertical', { rotate: 12, opacity: 0, duration: .9 }, .5)
        .from('.hero__meta,.hero__scroll', { opacity: 0, y: 24, stagger: .12 }, .75); 
        
    if (window.innerWidth > 900) {
        document.querySelector('.hero').addEventListener('mousemove', e => { 
            const dx = (e.clientX / innerWidth - .5) * 20; 
            gsap.to('.hero__title', { x: dx, duration: .8 }); 
            gsap.to('.hero__image img', { x: -dx * .25, duration: .8 }); 
        }); 
    }
}

function initModelIndex() { 
    const list = document.querySelector('.model-list'), preview = document.querySelector('.hover-preview'), pimg = preview.querySelector('img'); 
    models.forEach(m => { 
        const b = document.createElement('button'); 
        b.className = 'model-row'; 
        b.innerHTML = `<span>${m.no}</span><strong>${m.name}</strong><span>${m.cat.split('/')[0]}</span>`; 
        b.addEventListener('mouseenter', () => { pimg.src = m.img; preview.style.opacity = 1 }); 
        b.addEventListener('mousemove', e => gsap.to(preview, { x: e.clientX + 170, y: e.clientY, duration: .25 })); 
        b.addEventListener('mouseleave', () => preview.style.opacity = 0); 
        b.addEventListener('click', () => openProfile(m)); 
        list.appendChild(b); 
    }); 
}

function initModelProfiles() { 
    document.querySelector('.profile-close').addEventListener('click', closeProfile); 
    document.querySelector('.open-featured').addEventListener('click', () => openProfile(models[1])); 
}

function openProfile(m) { 
    const p = document.querySelector('.profile'), c = document.querySelector('.profile-content'); 
    c.innerHTML = `<div><h2>${m.name.replace(' ', '<br>')}</h2><p>${m.cat}</p><dl><dt>HEIGHT</dt><dd>${m.height}</dd><dt>SHOE</dt><dd>${m.shoe}</dd><dt>HAIR</dt><dd>${m.hair}</dd><dt>EYES</dt><dd>${m.eyes}</dd></dl><a class="outline-btn" href="#booking">BOOK ${m.name.split(' ')[0]} →</a><a class="text-btn" href="https://instagram.com" target="_blank" rel="noreferrer">SOCIAL ARCHIVE ↗</a></div><div class="profile-grid"><img src="${m.img}" alt="${m.name} portrait"><img src="${m.img}&sat=-100" alt="${m.name} full body editorial"><img src="${m.img}&crop=faces" alt="${m.name} beauty close-up"><img src="${m.img}&w=1200" alt="${m.name} runway image"></div>`; 
    p.setAttribute('aria-hidden', 'false'); 
    gsap.to(p, { clipPath: 'inset(0 0 0% 0)', duration: .8, ease: 'expo.inOut' }); 
    if (lenis) lenis.stop(); 
    c.querySelectorAll('a[href^="#"]').forEach(anchor => { 
        anchor.addEventListener('click', function (e) { 
            e.preventDefault(); 
            try {
                const target = document.querySelector(this.getAttribute('href')); 
                if (target) { 
                    closeProfile(); 
                    setTimeout(() => { 
                        if (lenis) lenis.scrollTo(target, { duration: 1.2 }); 
                    }, 700); 
                } 
            } catch (err) {
                console.warn('Invalid scroll target:', err);
            }
        }); 
    }); 
}

function closeProfile() { 
    const p = document.querySelector('.profile'); 
    gsap.to(p, { clipPath: 'inset(100% 0 0 0)', duration: .65, ease: 'expo.inOut', onComplete: () => { 
        p.setAttribute('aria-hidden', 'true'); 
        if (lenis) lenis.start(); 
    } }); 
}

function initRunway() { 
    const track = document.querySelector('.runway-track'); 
    runwayImages.forEach((id, i) => { 
        track.insertAdjacentHTML('beforeend', `<article class="runway-panel image-hover"><img loading="lazy" src="https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80" alt="Runway archive look ${String(i + 14).padStart(3, '0')}"><p>PARIS<br>FW26<br><br>LOOK ${String(i + 14).padStart(3, '0')}</p></article>`) 
    }); 
}

function initPolaroidMode() { 
    const board = document.querySelector('.polaroid-board'), list = document.querySelector('.model-list'), btn = document.getElementById('polaroidToggle'); 
    models.forEach((m, i) => { 
        const card = document.createElement('article'); 
        card.className = 'polaroid'; 
        card.style.left = `${(i % 4) * 240}px`; 
        card.style.top = `${Math.floor(i / 4) * 330 + 20}px`; 
        card.style.transform = `rotate(${(i % 2 ? 1 : -1) * (3 + i % 3)}deg)`; 
        card.innerHTML = `<img src="${m.img}" alt="Polaroid of ${m.name}"><strong>${m.name}</strong><p>${m.no} / ${m.cat}</p>`; 
        board.appendChild(card); 
    }); 
    btn.addEventListener('click', () => { 
        board.classList.toggle('is-active'); 
        list.classList.toggle('is-hidden'); 
        btn.textContent = board.classList.contains('is-active') ? 'INDEX VIEW' : 'POLAROID VIEW' 
    }); 
}

function makeDraggable(el) { 
    let sx = 0, sy = 0, dx = 0, dy = 0, on = false; 
    const onPointerDown = e => { 
        on = true; 
        el.setPointerCapture(e.pointerId); 
        sx = e.clientX - dx; 
        sy = e.clientY - dy; 
        el.style.zIndex = 20; 
    }; 
    const onPointerMove = e => { 
        if (!on) return; 
        dx = e.clientX - sx; 
        dy = e.clientY - sy; 
        el.style.translate = `${dx}px ${dy}px`; 
    }; 
    const onPointerUp = () => { 
        on = false; 
        el.style.zIndex = ''; 
    }; 
    el.addEventListener('pointerdown', onPointerDown); 
    el.addEventListener('pointermove', onPointerMove); 
    el.addEventListener('pointerup', onPointerUp); 
    
    return () => {
        el.removeEventListener('pointerdown', onPointerDown); 
        el.removeEventListener('pointermove', onPointerMove); 
        el.removeEventListener('pointerup', onPointerUp); 
        el.style.translate = '';
        el.style.zIndex = '';
    };
}

function initMagneticButtons() { 
    const elements = document.querySelectorAll('.magnetic');
    const listeners = [];
    
    elements.forEach(el => {
        const onMouseMove = e => { 
            const r = el.getBoundingClientRect(); 
            gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .25, duration: .35 }) 
        };
        const onMouseLeave = () => gsap.to(el, { x: 0, y: 0, duration: .45 });
        
        el.addEventListener('mousemove', onMouseMove);
        el.addEventListener('mouseleave', onMouseLeave);
        listeners.push({ el, onMouseMove, onMouseLeave });
    });
    
    return () => {
        listeners.forEach(({ el, onMouseMove, onMouseLeave }) => {
            el.removeEventListener('mousemove', onMouseMove);
            el.removeEventListener('mouseleave', onMouseLeave);
            gsap.set(el, { clearProps: 'all' });
        });
    };
}

function initCounters() { 
    const io = new IntersectionObserver(entries => entries.forEach(en => { 
        if (!en.isIntersecting) return; 
        en.target.querySelectorAll('[data-count]').forEach(el => gsap.to(el, { 
            textContent: el.dataset.count, 
            duration: 1.8, 
            snap: { textContent: 1 }, 
            ease: 'power2.out', 
            onUpdate() { 
                el.textContent = Math.round(el.textContent) + (el.dataset.count === '42' ? '' : '+') 
            } 
        })); 
        io.unobserve(en.target) 
    }), { threshold: .35 }); 
    io.observe(document.querySelector('.stats')); 
}

function initForms() { 
    document.querySelectorAll('form').forEach(form => form.addEventListener('submit', e => { 
        e.preventDefault(); 
        let ok = true; 
        form.querySelectorAll('[required]').forEach(f => { 
            const bad = !f.value || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)); 
            f.classList.toggle('field-error', bad); 
            if (bad) ok = false; 
        }); 
        form.querySelector('.form-message').textContent = ok ? 'REQUEST RECEIVED — OUR CASTING DESK WILL RESPOND.' : 'COMPLETE THE MARKED FIELDS WITH VALID DETAILS.'; 
    })); 
}

function initBackToTop() { 
    document.getElementById('backToTop').addEventListener('click', () => { 
        if (lenis) { 
            lenis.scrollTo(0, { duration: 1.5 }); 
        } else { 
            scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }); 
        } 
    }); 
}

function initNewFaces() { 
    const wrap = document.querySelector('.casting-list'); 
    models.slice(2, 7).forEach((m, i) => wrap.insertAdjacentHTML('beforeend', `<div class="casting-row"><span>NEW FACE / ${String(i + 1).padStart(3, '0')} — ${m.name}</span><img loading="lazy" src="${m.img}" alt="Casting thumbnail for ${m.name}"></div>`)); 
}

document.addEventListener('DOMContentLoaded', () => { 
    if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger); 
    
    initSmoothScroll(); 
    initNavigation(); 
    initModelIndex(); 
    initModelProfiles(); 
    initRunway();
    initPolaroidMode(); 
    initNewFaces(); 
    initCounters(); 
    initForms(); 
    initBackToTop(); 
    initPreloader(); 
    
    // Set up responsive matchMedia
    const mm = gsap.matchMedia();
    
    // Desktop Setup (min-width: 901px)
    mm.add("(min-width: 901px)", () => {
        const cleanCursor = initCursor();
        const cleanMagnetic = initMagneticButtons();
        
        // Draggable polaroids
        const polaroids = document.querySelectorAll('.polaroid');
        const dragCleanups = Array.from(polaroids).map(card => makeDraggable(card));
        
        // Runway horizontal pin
        const track = document.querySelector('.runway-track');
        let runwayTrigger;
        if (track && !prefersReduced) {
            runwayTrigger = gsap.to(track, { 
                x: () => -(track.scrollWidth - innerWidth + 80), 
                ease: 'none', 
                scrollTrigger: { 
                    trigger: '.runway', 
                    start: 'top top', 
                    end: () => '+=' + track.scrollWidth, 
                    pin: true, 
                    scrub: 1, 
                    invalidateOnRefresh: true 
                } 
            });
        }
        
        // Editorial parallax animations
        const edTriggers = [];
        if (!prefersReduced) {
            gsap.utils.toArray('.ed').forEach((el, i) => {
                const anim = gsap.to(el, { 
                    yPercent: i % 2 ? -18 : 16, 
                    scrollTrigger: { 
                        trigger: '.editorial', 
                        scrub: 1 
                    } 
                });
                edTriggers.push(anim);
            });
        }
        
        // Scroll Fade-ins
        const fadeTriggers = [];
        if (!prefersReduced) {
            gsap.utils.toArray('.faces h2 > *,.agency h2,.references span,.quotes blockquote,.contact h2').forEach(el => {
                const anim = gsap.from(el, { 
                    y: 80, 
                    opacity: 0, 
                    rotate: .8, 
                    duration: 1, 
                    scrollTrigger: { 
                        trigger: el, 
                        start: 'top 82%' 
                    } 
                });
                fadeTriggers.push(anim);
            });
        }
        
        // Image Parallax Hover
        const hoverImages = [];
        gsap.utils.toArray('.image-hover img').forEach(img => {
            const parent = img.parentElement;
            const onMouseMove = e => {
                const r = img.getBoundingClientRect(); 
                gsap.to(img, { x: (e.clientX - r.left - r.width / 2) * -.025, y: (e.clientY - r.top - r.height / 2) * -.025, scale: 1.04, duration: .6 })
            };
            const onMouseLeave = () => gsap.to(img, { x: 0, y: 0, scale: 1, duration: .7 });
            parent.addEventListener('mousemove', onMouseMove);
            parent.addEventListener('mouseleave', onMouseLeave);
            hoverImages.push({ parent, onMouseMove, onMouseLeave });
        });
        
        return () => {
            cleanCursor();
            cleanMagnetic();
            dragCleanups.forEach(cleanup => cleanup());
            if (runwayTrigger && runwayTrigger.scrollTrigger) runwayTrigger.scrollTrigger.kill();
            edTriggers.forEach(anim => { if (anim.scrollTrigger) anim.scrollTrigger.kill(); });
            fadeTriggers.forEach(anim => { if (anim.scrollTrigger) anim.scrollTrigger.kill(); });
            hoverImages.forEach(({ parent, onMouseMove, onMouseLeave }) => {
                parent.removeEventListener('mousemove', onMouseMove);
                parent.removeEventListener('mouseleave', onMouseLeave);
            });
            gsap.killTweensOf('.image-hover img');
            gsap.set('.image-hover img', { clearProps: 'all' });
        };
    });
    
    // Mobile Setup (max-width: 900px)
    mm.add("(max-width: 900px)", () => {
        // Scroll Fade-ins for headings/content but simpler performance optimized for mobile
        const fadeTriggers = [];
        if (!prefersReduced) {
            gsap.utils.toArray('.faces h2 > *,.agency h2,.references span,.quotes blockquote,.contact h2').forEach(el => {
                const anim = gsap.from(el, { 
                    y: 40, 
                    opacity: 0, 
                    duration: 0.8, 
                    scrollTrigger: { 
                        trigger: el, 
                        start: 'top 88%' 
                    } 
                });
                fadeTriggers.push(anim);
            });
        }
        return () => {
            fadeTriggers.forEach(anim => { if (anim.scrollTrigger) anim.scrollTrigger.kill(); });
        };
    });
    
    if (prefersReduced) { 
        document.querySelector('.site-nav').style.opacity = 1; 
        initHero(); 
    } 
});
