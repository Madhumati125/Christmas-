const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
}
// Use GSAP when available; the page remains fully functional without it.
if (window.gsap) {
  gsap.from('.hero-copy > *', { y: 28, opacity: 0, duration: .8, stagger: .13, ease: 'power2.out' });
  gsap.from('.tree', { scale: .88, opacity: 0, duration: 1.1, delay: .25, ease: 'back.out(1.4)' });
  gsap.from('.message > *', { y: 25, opacity: 0, duration: .8, stagger: .12, delay: .2, scrollTrigger: false });
}
