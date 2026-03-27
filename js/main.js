/* ================================================
   VIRTUAL HUB — main.js FULL UPGRADE
   ================================================ */

/* ── Preloader ── */
window.addEventListener('load', function() {
  setTimeout(function() {
    var p = document.getElementById('preloader');
    if (p) {
      p.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)';
      p.style.opacity    = '0';
      p.style.transform  = 'scale(1.04)';
      setTimeout(function() { p.classList.add('done'); }, 900);
    }
  }, 1800);
});

/* ── Custom Cursor ── */
var cursor = document.getElementById('cursor');
var trail  = document.getElementById('cursorTrail');
var mx = 0, my = 0, tx = 0, ty = 0;
var isMoving = false, moveTimer;

document.addEventListener('mousemove', function(e) {
  mx = e.clientX; my = e.clientY;
  if (cursor) {
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  }
  if (!isMoving) {
    isMoving = true;
    if (trail) trail.style.opacity = '1';
  }
  clearTimeout(moveTimer);
  moveTimer = setTimeout(function() {
    isMoving = false;
    if (trail) trail.style.opacity = '0.5';
  }, 150);
});

function animTrail() {
  tx += (mx - tx) * 0.09;
  ty += (my - ty) * 0.09;
  if (trail) {
    trail.style.left = tx + 'px';
    trail.style.top  = ty + 'px';
  }
  requestAnimationFrame(animTrail);
}
if (trail) animTrail();

/* Cursor hover states */
function addCursorHover(selector, scale, trailScale, color) {
  document.querySelectorAll(selector).forEach(function(el) {
    el.addEventListener('mouseenter', function() {
      if (cursor) {
        cursor.style.transform = 'translate(-50%,-50%) scale(' + scale + ')';
        cursor.style.background = color || 'var(--gold)';
      }
      if (trail) {
        trail.style.transform = 'translate(-50%,-50%) scale(' + trailScale + ')';
        trail.style.borderColor = color ? color.replace(')', ',0.5)').replace('rgb', 'rgba') : 'rgba(212,168,67,0.7)';
      }
    });
    el.addEventListener('mouseleave', function() {
      if (cursor) {
        cursor.style.transform = 'translate(-50%,-50%) scale(1)';
        cursor.style.background = 'var(--gold)';
      }
      if (trail) {
        trail.style.transform = 'translate(-50%,-50%) scale(1)';
        trail.style.borderColor = 'rgba(212,168,67,0.45)';
      }
    });
  });
}

addCursorHover('a, button, .pill, .tab-btn', 2, 1.8);
addCursorHover('.plant-showcase-card, .feature-card, .recipe-card', 1.5, 2.5);

/* ── Navbar Scroll ── */
var navbar = document.getElementById('navbar');
var lastScroll = 0;
window.addEventListener('scroll', function() {
  var current = window.scrollY;
  if (!navbar) return;
  if (current > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = current;
}, { passive: true });

/* ── Scroll Reveal with Blur ── */
function initReveal() {
  var els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(function(el) { el.classList.add('is-visible'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el    = entry.target;
      var delay = parseFloat(el.getAttribute('data-reveal-delay') || '0');
      setTimeout(function() {
        el.classList.add('is-visible');
      }, delay * 1000);
      obs.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function(el) { obs.observe(el); });
}
initReveal();

/* ── Hero Particles ── */
var hc = document.getElementById('heroCanvas');
if (hc) {
  var emojis = ['🌿','🍃','🌱','🍀','🌾','✦','◆','🌺','✿'];
  for (var i = 0; i < 22; i++) {
    var p = document.createElement('span');
    p.className = 'hero__particle';
    var size = 0.6 + Math.random() * 1.3;
    p.style.cssText = [
      'left:'   + (Math.random() * 100) + '%',
      'bottom:-50px',
      'font-size:' + size + 'rem',
      '--tx:'   + ((Math.random() - 0.5) * 180) + 'px',
      '--tr:'   + (Math.random() * 600 - 300) + 'deg',
      'animation-duration:' + (7 + Math.random() * 12) + 's',
      'animation-delay:'    + (Math.random() * 12) + 's'
    ].join(';');
    p.textContent = emojis[i % emojis.length];
    hc.appendChild(p);
  }
}

/* ── Animated Number Counter ── */
function animCount(el, target, duration) {
  var start = 0;
  var startTime = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);
    var ease = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}
var countEls = document.querySelectorAll('[data-count]');
if (countEls.length && 'IntersectionObserver' in window) {
  var cObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (!e.isIntersecting) return;
      animCount(e.target, parseInt(e.target.getAttribute('data-count'), 10), 2000);
      cObs.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  countEls.forEach(function(el) { cObs.observe(el); });
}

/* ── Smooth Image Load ── */
document.querySelectorAll('img').forEach(function(img) {
  img.style.transition = 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)';
  if (!img.complete) {
    img.style.opacity   = '0';
    img.style.transform = 'scale(1.03)';
    img.addEventListener('load', function() {
      img.style.opacity   = '1';
      img.style.transform = 'scale(1)';
    });
  }
});

/* ── 3D Card Tilt ── */
function addTilt(selector, intensity) {
  intensity = intensity || 4;
  document.querySelectorAll(selector).forEach(function(card) {
    card.style.transformStyle = 'preserve-3d';
    card.addEventListener('mousemove', function(e) {
      var rect    = card.getBoundingClientRect();
      var x       = e.clientX - rect.left;
      var y       = e.clientY - rect.top;
      var cx      = rect.width  / 2;
      var cy      = rect.height / 2;
      var rotX    = ((y - cy) / cy) * -intensity;
      var rotY    = ((x - cx) / cx) * intensity;
      card.style.transform  = 'translateY(-10px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale(1.015)';
      card.style.transition = 'transform 0.08s';
      card.style.boxShadow  = '0 24px 64px rgba(0,0,0,0.5), 0 0 80px rgba(74,158,99,0.2)';
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform  = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.5s cubic-bezier(0.16,1,0.3,1)';
      card.style.boxShadow  = '';
    });
  });
}
addTilt('.plant-showcase-card', 4);
addTilt('.feature-card', 5);
addTilt('.recipe-preview-card', 3);

/* ── Ripple Effect ── */
var rippleStyle = document.createElement('style');
rippleStyle.textContent = '@keyframes rippleOut { 0%{transform:scale(0);opacity:0.5;} 100%{transform:scale(3.5);opacity:0;} }';
document.head.appendChild(rippleStyle);

function addRipple(selector) {
  document.querySelectorAll(selector).forEach(function(btn) {
    btn.style.position   = 'relative';
    btn.style.overflow   = 'hidden';
    btn.addEventListener('click', function(e) {
      var r    = document.createElement('span');
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height) * 1.5;
      r.style.cssText =
        'position:absolute;' +
        'width:'  + size + 'px;' +
        'height:' + size + 'px;' +
        'left:'   + (e.clientX - rect.left - size/2) + 'px;' +
        'top:'    + (e.clientY - rect.top  - size/2) + 'px;' +
        'background:rgba(255,255,255,0.22);' +
        'border-radius:50%;' +
        'pointer-events:none;' +
        'animation:rippleOut 0.65s cubic-bezier(0.16,1,0.3,1) forwards;';
      btn.appendChild(r);
      setTimeout(function() { r.remove(); }, 700);
    });
  });
}
addRipple('.btn-hero-primary,.btn-scan-nav,.btn-cta,.btn-browse,.btn-scan,.btn-start,.pill');

/* ── Pill Spring Click ── */
document.querySelectorAll('.pill').forEach(function(pill) {
  pill.addEventListener('click', function() {
    pill.style.animation = 'none';
    void pill.offsetWidth;
    pill.style.animation = 'pillSpring 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards';
  });
});

/* ── Tab Enhanced Transition ── */
document.querySelectorAll('.tab-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var panel = document.querySelector('#panel-' + btn.dataset.tab);
    if (panel) {
      panel.style.animation = 'none';
      void panel.offsetWidth;
      panel.style.animation = 'tabReveal 0.5s cubic-bezier(0.16,1,0.3,1) both';
    }
  });
});

/* ── Smooth Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    var t = document.querySelector(a.getAttribute('href'));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Page Transitions ── */
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.6s cubic-bezier(0.16,1,0.3,1)';
window.addEventListener('load', function() {
  setTimeout(function() { document.body.style.opacity = '1'; }, 80);
});

document.querySelectorAll('a[href]').forEach(function(link) {
  var href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.body.style.transition = 'opacity 0.4s cubic-bezier(0.7,0,0.84,0), transform 0.4s cubic-bezier(0.7,0,0.84,0), filter 0.4s';
    document.body.style.opacity    = '0';
    document.body.style.transform  = 'translateY(-12px) scale(1.01)';
    document.body.style.filter     = 'blur(4px)';
    setTimeout(function() { window.location.href = href; }, 380);
  });
});

/* ── Active nav link ── */
var page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navbar__link').forEach(function(link) {
  var h = link.getAttribute('href') || '';
  if (h === page || h.endsWith('/' + page)) link.classList.add('active');
});