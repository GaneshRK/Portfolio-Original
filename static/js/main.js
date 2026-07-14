
/* =========================================
   MAIN JS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     LUCIDE ICONS
  ========================= */
  if(window.lucide){
    lucide.createIcons();
  }

  /* =========================
     FOOTER YEAR
  ========================= */
  const year =
  document.getElementById("year");

  if(year){
    year.textContent =
    new Date().getFullYear();
  }

  /* =========================
     PREMIUM MOBILE NAVBAR
  ========================= */

  const toggle =
  document.querySelector(
    '.nav-toggle'
  );

  const navLinks =
  document.querySelector(
    '.nav-links'
  );

  if(toggle && navLinks){

    /* TOGGLE MENU */
    toggle.addEventListener(
      'click',
      (e)=>{

        e.stopPropagation();

        navLinks.classList.toggle(
          'show'
        );

        toggle.classList.toggle(
          'active'
        );

      }
    );

    /* CLOSE ON OUTSIDE CLICK */
    document.addEventListener(
      'click',
      (e)=>{

        const inside =
        navLinks.contains(
          e.target
        ) ||
        toggle.contains(
          e.target
        );

        if(!inside){

          navLinks.classList.remove(
            'show'
          );

          toggle.classList.remove(
            'active'
          );

        }

      }
    );

    /* CLOSE ON LINK CLICK */
    navLinks
    .querySelectorAll('a')
    .forEach(link=>{

      link.addEventListener(
        'click',
        ()=>{

          navLinks.classList.remove(
            'show'
          );

          toggle.classList.remove(
            'active'
          );

        }
      );

    });

  }

  /* =========================
     SCROLL ANIMATIONS
  ========================= */

  const animatedElements =
  document.querySelectorAll(
    '.page-animate'
  );

  const observer =
  new IntersectionObserver(

    (entries)=>{

      entries.forEach(
        (entry)=>{

          if(
            entry.isIntersecting
          ){

            entry.target.classList.add(
              'show'
            );

          }

        }
      );

    },

    {
      threshold:0.15
    }

  );

  animatedElements.forEach(
    (el)=>{
      observer.observe(el);
    }
  );

  /* =========================
     PARALLAX HERO
  ========================= */

  const hero =
  document.querySelector(
    '.hero'
  );

  if(hero){

    window.addEventListener(
      'mousemove',
      (e)=>{

        const x =
        (
          window.innerWidth/2
          - e.clientX
        ) / 30;

        const y =
        (
          window.innerHeight/2
          - e.clientY
        ) / 30;

        hero.style.transform =
        `translate(${x}px,${y}px)`;

      }
    );

  }

  /* =========================
     ACTIVE NAV LINK
  ========================= */

  const currentPath =
  window.location.pathname;

  document
  .querySelectorAll(
    '.nav-links a'
  )
  .forEach(link=>{

    if(
      link.getAttribute(
        'href'
      ) === currentPath
    ){

      link.classList.add(
        'active'
      );

    }

  });

});
