 /* ================= ICONS & ANIMATIONS ================= */
 
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
});

document.getElementById("year").textContent = new Date().getFullYear();

/* ================= DROPDOWN MENU ================= */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggle || !navLinks) return;

  // Toggle menu when clicking button
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('show');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && e.target !== toggle) {
      navLinks.classList.remove('show');
    }
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll('.page-animate');

  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('show');
    }, index * 120); // stagger effect
  });
});
document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll('.page-animate');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if(entry.isIntersecting){
        setTimeout(() => {
          entry.target.classList.add('show');
        }, index * 120);
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));

});
