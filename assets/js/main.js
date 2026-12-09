/* ==========================================================================
   Cannis Rojo Production — site behaviour
   Vanilla JS, no dependencies. Safe to load with a plain <script> tag.
   ========================================================================== */
(function () {
  'use strict';

  /* ── Footer year ──────────────────────────────────────────────────────── */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Mobile nav ───────────────────────────────────────────────────────── */
  var toggle = document.getElementById('navToggle');
  var links  = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ── Contact form (Formspree-compatible, degrades gracefully) ─────────── */
  var form   = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  if (form && status) {
    form.addEventListener('submit', function (e) {
      // Until a real form ID is configured, fall back to a mailto so no lead is lost.
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        var data = new FormData(form);
        var body =
          'Name: '  + (data.get('name')  || '') + '\n' +
          'Email: ' + (data.get('email') || '') + '\n' +
          'Phone: ' + (data.get('phone') || '') + '\n\n' +
          (data.get('message') || '');
        window.location.href =
          'mailto:jaesteva00@gmail.com?subject=' +
          encodeURIComponent('New inquiry from crojobeats.com') +
          '&body=' + encodeURIComponent(body);
        status.textContent = 'Opening your email app…';
        status.className = 'form__status is-ok';
        return;
      }

      e.preventDefault();
      status.textContent = 'Sending…';
      status.className = 'form__status';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('bad response');
          form.reset();
          status.textContent = 'Thanks — we’ll get back to you shortly.';
          status.className = 'form__status is-ok';
        })
        .catch(function () {
          status.textContent = 'Something went wrong. Email jaesteva00@gmail.com instead.';
          status.className = 'form__status is-err';
        });
    });
  }

     /* Studio / mobile booking switch. Two separate GoHighLevel calendars,
          because the price differs. Show one, hide the other. */
     var modeBtns = document.querySelectorAll('.bookmode__btn');
     if (modeBtns.length) {
            var panels = {
                     studio: document.getElementById('cal-studio'),
                     mobile: document.getElementById('cal-mobile')
            };
            Array.prototype.forEach.call(modeBtns, function (btn) {
                     btn.addEventListener('click', function () {
                                var want = btn.getAttribute('data-cal');
                                Array.prototype.forEach.call(modeBtns, function (b) {
                                             var on = b === btn;
                                             b.classList.toggle('is-on', on);
                                             b.setAttribute('aria-selected', on ? 'true' : 'false');
                                });
                                Object.keys(panels).forEach(function (key) {
                                             if (panels[key]) panels[key].classList.toggle('is-hidden', key !== want);
                                });
                     });
            });
     }
})();
