const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function closeNav(returnFocus) {
  if (!navToggle || !navLinks) return;
  navLinks.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation');
  if (returnFocus) navToggle.focus();
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeNav(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeNav(true);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 680) closeNav(false);
  });
}

/* Scroll-spy: highlight the nav link for the section in view. */
const spyLinks = document.querySelectorAll('.nav-links a[href^="#"]');
if (spyLinks.length && 'IntersectionObserver' in window) {
  const linkById = new Map();
  spyLinks.forEach((link) => linkById.set(link.getAttribute('href').slice(1), link));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        spyLinks.forEach((link) => {
          link.classList.remove('is-active');
          link.removeAttribute('aria-current');
        });
        const active = linkById.get(entry.target.id);
        if (active) {
          active.classList.add('is-active');
          active.setAttribute('aria-current', 'true');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  document.querySelectorAll('main section[id]').forEach((section) => {
    if (linkById.has(section.id)) observer.observe(section);
  });
}

/* Portrait placeholder: hide the <img> if profile.jpg is not present yet,
   so the styled initials fallback shows instead of a broken-image icon. */
const profilePhoto = document.querySelector('.profile-photo');
if (profilePhoto) {
  profilePhoto.addEventListener('error', () => { profilePhoto.hidden = true; });
  if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
    profilePhoto.hidden = true;
  }
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
