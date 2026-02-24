/* ============================================================
   DHARUN KUMAR M – PORTFOLIO SCRIPTS
   Handles: preloader, cursor, navbar, typing, scroll reveals,
            skill bars, counters, particles, form & back-to-top
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ----------------------------------------------------------
     PRELOADER
  ---------------------------------------------------------- */
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => preloader.classList.add("hidden"), 600);
  });

  /* ----------------------------------------------------------
     CUSTOM CURSOR
  ---------------------------------------------------------- */
  const cursorDot = document.getElementById("cursorDot");
  const cursorOutline = document.getElementById("cursorOutline");

  if (window.matchMedia("(hover: hover)").matches) {
    let mouseX = 0,
      mouseY = 0,
      outlineX = 0,
      outlineY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows instantly
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth outline follow
    function animateCursor() {
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Grow cursor on interactive elements
    const interactives = document.querySelectorAll(
      "a, button, .project-card, .cert-card, .glass-card, input, textarea"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorOutline.style.width = "56px";
        cursorOutline.style.height = "56px";
        cursorOutline.style.borderColor = "rgba(0, 240, 255, 0.5)";
      });
      el.addEventListener("mouseleave", () => {
        cursorOutline.style.width = "36px";
        cursorOutline.style.height = "36px";
        cursorOutline.style.borderColor = "rgba(0, 240, 255, 1)";
      });
    });
  }

  /* ----------------------------------------------------------
     NAVBAR – Scroll Effects & Active Link
  ---------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  // Scrolled style
  function handleNavScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  }

  // Active link highlight on scroll
  function highlightNavLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", () => {
    handleNavScroll();
    highlightNavLink();
  });

  // Mobile menu toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    document.body.style.overflow = navMenu.classList.contains("active")
      ? "hidden"
      : "";
  });

  // Close mobile menu on link click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  /* ----------------------------------------------------------
     TYPING ANIMATION
  ---------------------------------------------------------- */
  const typewriterEl = document.getElementById("typewriter");
  const phrases = [
    "Full Stack Developer",
    "AI Enthusiast",
    "Problem Solver",
    "React Developer",
    "Python Programmer",
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 80;
  const deletingSpeed = 40;
  const pauseBeforeDelete = 1800;
  const pauseBeforeType = 400;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = pauseBeforeDelete;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = pauseBeforeType;
    }

    setTimeout(typeEffect, delay);
  }
  typeEffect();

  /* ----------------------------------------------------------
     HERO PARTICLES
  ---------------------------------------------------------- */
  const particlesContainer = document.getElementById("heroParticles");
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100 + 100}%`;
    particle.style.animationDelay = `${Math.random() * 8}s`;
    particle.style.animationDuration = `${6 + Math.random() * 6}s`;
    particle.style.width = `${2 + Math.random() * 3}px`;
    particle.style.height = particle.style.width;
    particle.style.opacity = `${0.2 + Math.random() * 0.5}`;
    particlesContainer.appendChild(particle);
  }

  /* ----------------------------------------------------------
     SCROLL REVEAL (Intersection Observer)
  ---------------------------------------------------------- */
  const revealElements = document.querySelectorAll(
    ".reveal-up, .reveal-left, .reveal-right"
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el, i) => {
    el.style.transitionDelay = `${i % 4 * 0.1}s`;
    revealObserver.observe(el);
  });

  /* ----------------------------------------------------------
     ANIMATED SKILL BARS
  ---------------------------------------------------------- */
  const skillBars = document.querySelectorAll(".skill-progress");

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute("data-width");
          bar.style.width = `${targetWidth}%`;
          skillObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));

  /* ----------------------------------------------------------
     COUNTER ANIMATION (About section stats)
  ---------------------------------------------------------- */
  const statNumbers = document.querySelectorAll(".stat-number");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-target"), 10);
          let current = 0;
          const increment = target / 40;
          const duration = 1200;
          const stepTime = duration / 40;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              el.textContent = target;
              clearInterval(timer);
            } else {
              el.textContent = Math.ceil(current);
            }
          }, stepTime);

          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((num) => counterObserver.observe(num));

  /* ----------------------------------------------------------
     BACK TO TOP BUTTON
  ---------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ----------------------------------------------------------
     CONTACT FORM with EmailJS Integration
  ---------------------------------------------------------- */
  
  // Initialize EmailJS with PUBLIC KEY only
  (function(){
    emailjs.init("6juMxNVsUyN8Lth0-");
  })();

  const contactForm = document.getElementById("contact-form");

  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const btn = contactForm.querySelector("button[type='submit']");
    const statusEl = document.getElementById("status");
    const originalHTML = btn.innerHTML;

    // Show loading state
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    statusEl.innerHTML = "";

    // Send email via EmailJS
    emailjs.sendForm(
      "service_7nit7q9",        // your service ID
      "template_uvunkd5",       // your template ID
      this
    )
    .then(function() {
      statusEl.style.color = "var(--accent)";
      statusEl.innerHTML = "✅ Message sent successfully!";
      btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        statusEl.innerHTML = "";
        contactForm.reset();
      }, 3000);
    }, function(error) {
      statusEl.style.color = "#ff6b6b";
      statusEl.innerHTML = "❌ Failed to send message. Please try again.";
      console.error("EmailJS Error:", error);
      
      btn.innerHTML = originalHTML;
      btn.disabled = false;
      
      setTimeout(() => {
        statusEl.innerHTML = "";
      }, 5000);
    });
  });

  /* ----------------------------------------------------------
     TILT EFFECT ON PROJECT CARDS (subtle 3D)
  ---------------------------------------------------------- */
  const tiltCards = document.querySelectorAll(".project-card, .cert-card");

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* ----------------------------------------------------------
     SMOOTH ANCHOR SCROLLING (fallback)
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
