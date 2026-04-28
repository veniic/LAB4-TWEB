// ============================================================
//  script.js  –  Efecte vizuale JavaScript pentru Lab 3
//  Site: Despre România
// ============================================================

// ── 1. FADE-IN la incarcarea paginii ────────────────────────
window.addEventListener('load', function () {
    var wrapper = document.querySelector('.wrapper');
    if (!wrapper) return;
    wrapper.style.opacity = '0';
    wrapper.style.transition = 'opacity 0.8s ease';
    setTimeout(function () {
        wrapper.style.opacity = '1';
    }, 100);
});

// ── 2. MESAJ DE BINE-VENIT in header (apare dupa 1 secundă) ─
window.addEventListener('load', function () {
    var header = document.querySelector('header');
    if (!header) return;
    var msg = document.createElement('p');
    msg.id = 'welcome-msg';
    msg.style.cssText = 'margin:6px 0 0; font-size:0.85em; opacity:0; transition:opacity 1s ease; color:#ffd700;';
    msg.textContent = 'Bine ați venit pe site-ul despre România!';
    header.appendChild(msg);
    setTimeout(function () { msg.style.opacity = '1'; }, 1000);
});

// ── 3. EVIDENTIEREA linkului activ din navigatie ─────────────
(function highlightActiveNav() {
    var links = document.querySelectorAll('nav a');
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === currentPage) {
            link.style.cssText = 'color:#cc0000; text-decoration:underline; font-weight:bold;';
        }
        // hover suplimentar cu JS
        link.addEventListener('mouseenter', function () {
            if (href !== currentPage) this.style.backgroundColor = '#d0d0d0';
        });
        link.addEventListener('mouseleave', function () {
            if (href !== currentPage) this.style.backgroundColor = '';
        });
    });
})();

// ── 4. CEAS în timp real in footer ──────────────────────────
window.addEventListener('load', function () {
    var footer = document.querySelector('footer');
    if (!footer) return;
    var clock = document.createElement('span');
    clock.id = 'live-clock';
    clock.style.cssText = 'margin-left:20px; font-size:0.85em; color:#ffd700;';
    footer.appendChild(clock);

    function updateClock() {
        var now = new Date();
        var h = String(now.getHours()).padStart(2, '0');
        var m = String(now.getMinutes()).padStart(2, '0');
        var s = String(now.getSeconds()).padStart(2, '0');
        clock.textContent = '⏰ ' + h + ':' + m + ':' + s;
    }
    updateClock();
    setInterval(updateClock, 1000);
});

// ── 5. BUTON "Sus" – scroll smooth inapoi la inceput ────────
window.addEventListener('load', function () {
    var btn = document.createElement('button');
    btn.id = 'btn-top';
    btn.textContent = '▲ Sus';
    btn.style.cssText = [
        'position:fixed', 'bottom:25px', 'right:25px',
        'padding:10px 16px', 'background:#003366', 'color:#fff',
        'border:none', 'border-radius:6px', 'cursor:pointer',
        'font-size:14px', 'display:none', 'z-index:999',
        'box-shadow:0 3px 8px rgba(0,0,0,0.4)',
        'transition:background 0.3s'
    ].join(';');
    document.body.appendChild(btn);

    window.addEventListener('scroll', function () {
        btn.style.display = window.scrollY > 200 ? 'block' : 'none';
    });
    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    btn.addEventListener('mouseenter', function () { this.style.background = '#cc0000'; });
    btn.addEventListener('mouseleave', function () { this.style.background = '#003366'; });
});

// ── 6. TOOLTIP pe imagini (titlu imagine la hover) ───────────
window.addEventListener('load', function () {
    var images = document.querySelectorAll('.sidebar img, .content img');
    var tooltip = document.createElement('div');
    tooltip.style.cssText = [
        'position:fixed', 'background:rgba(0,0,0,0.75)', 'color:#fff',
        'padding:5px 10px', 'border-radius:4px', 'font-size:13px',
        'pointer-events:none', 'display:none', 'z-index:1000'
    ].join(';');
    document.body.appendChild(tooltip);

    images.forEach(function (img) {
        img.addEventListener('mouseenter', function (e) {
            if (img.alt) {
                tooltip.textContent = img.alt;
                tooltip.style.display = 'block';
            }
        });
        img.addEventListener('mousemove', function (e) {
            tooltip.style.left = (e.clientX + 12) + 'px';
            tooltip.style.top  = (e.clientY + 12) + 'px';
        });
        img.addEventListener('mouseleave', function () {
            tooltip.style.display = 'none';
        });
    });
});

// ── 7. CONTOR de vizite (sessionStorage) ────────────────────
(function visitCounter() {
    var key = 'ro_visit_count';
    var count = parseInt(sessionStorage.getItem(key) || '0') + 1;
    sessionStorage.setItem(key, count);

    window.addEventListener('load', function () {
        var footer = document.querySelector('footer');
        if (!footer) return;
        var counter = document.createElement('span');
        counter.style.cssText = 'display:block; font-size:0.8em; color:#aac4ff; margin-top:4px;';
        counter.textContent = 'Pagini vizitate în această sesiune: ' + count;
        footer.appendChild(counter);
    });
})();
