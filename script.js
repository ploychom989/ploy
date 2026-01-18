// Simple nav toggle for small screens
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('primary-navigation');

if(navToggle && navList){
  navToggle.addEventListener('click', () => {
    const isVisible = navList.dataset.visible === 'true';
    navList.dataset.visible = String(!isVisible);
    navToggle.setAttribute('aria-expanded', String(!isVisible));
  });

  // Close menu when a link inside nav is clicked (mobile)
  for (const a of navList.querySelectorAll('a')) {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 680) {
        navList.dataset.visible = 'false';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

// Reveal-on-scroll using IntersectionObserver
const reveals = document.querySelectorAll('.reveal');
if('IntersectionObserver' in globalThis && reveals.length){
  const obs = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: 0.12});
  for (const r of reveals) {
    obs.observe(r);
  }
} else {
  // fallback: show all
  for (const r of reveals) {
    r.classList.add('visible');
  }
}

// Simple typewriter effect for #typed
function typeWriter(el){
  if(!el) return;
  const text = el.dataset.text || el.textContent;
  el.textContent = '';
  el.classList.add('caret');
  let i = 0;
  const speed = 18; // ms per char
  function step(){
    if(i < text.length){
      el.textContent += text.charAt(i);
      i++;
      setTimeout(step, speed + (Math.random()*20));
    } else {
      // remove caret after short pause
      setTimeout(()=> el.classList.remove('caret'), 900);
    }
  }
  setTimeout(step, 300);
}
typeWriter(document.getElementById('typed'));

// Button ripple effect
for (const btn of document.querySelectorAll('.ripple')) {
  btn.addEventListener('click', function(e){
    const ink = document.createElement('span');
    ink.className = 'ripple-ink';
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.9;
    ink.style.width = ink.style.height = size + 'px';
    ink.style.left = (e.clientX - rect.left - size/2) + 'px';
    ink.style.top = (e.clientY - rect.top - size/2) + 'px';
    this.appendChild(ink);
    setTimeout(()=> ink.remove(), 700);
  });
}

// Certificate modal / lightbox
const certModal = document.getElementById('cert-modal');
const certModalImg = document.getElementById('cert-modal-img');
const certModalOverlay = document.getElementById('cert-modal-overlay');
const certModalClose = document.getElementById('cert-modal-close');

function openCertModal(src, alt){
  if(!certModal) return;
  certModalImg.src = src || '';
  certModalImg.alt = alt || 'Certificate';
  certModal.classList.add('open');
  certModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('cert-modal-open');
}

function closeCertModal(){
  if(!certModal) return;
  certModal.classList.remove('open');
  certModal.setAttribute('aria-hidden', 'true');
  certModalImg.src = '';
  document.body.classList.remove('cert-modal-open');
}

// Attach click handlers to View Certificate buttons
for (const v of document.querySelectorAll('.view-cert')){
  v.addEventListener('click', function(e){
    e.preventDefault();
    const src = this.dataset.src;
    openCertModal(src, this.dataset.alt || 'Certificate');
  });
}

if(certModalOverlay) certModalOverlay.addEventListener('click', closeCertModal);
if(certModalClose) certModalClose.addEventListener('click', closeCertModal);
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape') closeCertModal();
});
