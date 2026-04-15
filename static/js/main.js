 /* ================= ICONS & ANIMATIONS ================= */
 
 document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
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
