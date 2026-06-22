/* Surveying & Land Mapping Firm - Main UI Controller */

document.addEventListener("DOMContentLoaded", () => {
  // 0. Dynamic mobile drawer action duplication
  const navActions = document.querySelector(".nav-actions");
  const navMenu = document.querySelector(".nav-menu");
  if (navActions && navMenu) {
    const mobileActions = document.createElement("div");
    mobileActions.className = "nav-mobile-actions";
    
    const togglesWrapper = document.createElement("div");
    togglesWrapper.className = "nav-mobile-toggles";
    
    // Clone RTL button
    const rtlBtn = navActions.querySelector(".rtl-toggle-btn");
    if (rtlBtn) {
      const clonedRtl = rtlBtn.cloneNode(true);
      togglesWrapper.appendChild(clonedRtl);
    }
    
    // Clone Theme button
    const themeBtn = navActions.querySelector(".theme-toggle-btn");
    if (themeBtn) {
      const clonedTheme = themeBtn.cloneNode(true);
      togglesWrapper.appendChild(clonedTheme);
    }
    
    mobileActions.appendChild(togglesWrapper);
    
    // Clone Sign Up button
    const signUpBtn = navActions.querySelector(".btn-survey-primary");
    if (signUpBtn) {
      const clonedSignUp = signUpBtn.cloneNode(true);
      clonedSignUp.className = "btn-survey btn-survey-primary";
      clonedSignUp.style.padding = "12px 24px";
      clonedSignUp.style.width = "100%";
      clonedSignUp.style.justifyContent = "center";
      mobileActions.appendChild(clonedSignUp);
    }
    
    navMenu.appendChild(mobileActions);
  }

  // 1. Sticky Header
  const header = document.querySelector(".navbar-survey");
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Run once in case page starts scrolled

  // 2. Theme Toggle Controller
  const themeToggleBtns = document.querySelectorAll(".theme-toggle-btn");
  
  const updateThemeIcons = (isDark) => {
    themeToggleBtns.forEach(btn => {
      const sunIcon = btn.querySelector(".sun-icon");
      const moonIcon = btn.querySelector(".moon-icon");
      if (isDark) {
        if (sunIcon) sunIcon.style.display = "block";
        if (moonIcon) moonIcon.style.display = "none";
      } else {
        if (sunIcon) sunIcon.style.display = "none";
        if (moonIcon) moonIcon.style.display = "block";
      }
    });
  };

  // Set initial icon states
  const isCurrentlyDark = document.documentElement.classList.contains("dark-theme");
  updateThemeIcons(isCurrentlyDark);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark-theme");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      updateThemeIcons(isDark);
    });
  });

  // 2.5. RTL Toggle Controller
  const rtlToggleBtns = document.querySelectorAll(".rtl-toggle-btn");
  rtlToggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const isRTL = document.documentElement.getAttribute("dir") === "rtl";
      const newDir = isRTL ? "ltr" : "rtl";
      document.documentElement.setAttribute("dir", newDir);
      localStorage.setItem("rtl", isRTL ? "false" : "true");
    });
  });

  // 3. Mobile Navigation Drawer & Backdrop
  const mobileToggle = document.querySelector(".mobile-nav-toggle");
  
  // Create backdrop if not exists
  let backdrop = document.querySelector(".nav-backdrop");
  if (!backdrop && navMenu) {
    backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    navMenu.parentNode.insertBefore(backdrop, navMenu.nextSibling);
  }

  const toggleMobileMenu = () => {
    const isActive = navMenu.classList.toggle("active");
    backdrop.classList.toggle("show", isActive);
    document.body.style.overflow = isActive ? "hidden" : "";
  };

  if (mobileToggle) {
    mobileToggle.addEventListener("click", toggleMobileMenu);
  }

  if (backdrop) {
    backdrop.addEventListener("click", toggleMobileMenu);
  }

  // Handle dropdown toggle on mobile
  const dropdownItems = document.querySelectorAll(".nav-item");
  dropdownItems.forEach(item => {
    const link = item.querySelector(".nav-link-item");
    if (link && item.querySelector(".nav-dropdown")) {
      link.addEventListener("click", (e) => {
        if (window.innerWidth < 992) {
          e.preventDefault();
          item.classList.toggle("active");
        }
      });
    }
  });

  // 4. Portfolio Filter System
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active from all
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      portfolioItems.forEach(item => {
        const itemCat = item.getAttribute("data-category");
        if (filterValue === "all" || itemCat === filterValue) {
          item.style.display = "block";
          // Quick animate
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(item, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4 });
          }
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // 5. FAQ Accordion System
  const faqHeaders = document.querySelectorAll(".faq-header");
  faqHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const parent = header.parentElement;
      const isActive = parent.classList.contains("active");
      
      // Close all FAQs in this accordion
      const allItems = parent.parentElement.querySelectorAll(".faq-item");
      allItems.forEach(item => item.classList.remove("active"));

      if (!isActive) {
        parent.classList.add("active");
      }
    });
  });

  // 6. Contact Form Validation / Submission Mockup
  const contactForm = document.querySelector(".survey-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Basic validate
      let valid = true;
      const requiredInputs = contactForm.querySelectorAll("[required]");
      
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = "red";
        } else {
          input.style.borderColor = "";
        }
      });

      if (valid) {
        const submitBtn = contactForm.querySelector("[type='submit']");
        const originalText = submitBtn.innerText;
        submitBtn.disabled = true;
        submitBtn.innerText = "TRANSMITTING DATA...";

        setTimeout(() => {
          // Success Feedback
          const container = contactForm.parentElement;
          container.innerHTML = `
            <div class="text-center py-5">
              <div class="mb-4" style="font-size: 3rem; color: var(--color-accent);">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3 class="mb-2">TRANSMISSION SECURED</h3>
              <p class="text-muted">Your surveying inquiry has been registered under system transaction code #${Math.floor(Math.random() * 900000) + 100000}. A geodetic surveyor will review your requirements.</p>
            </div>
          `;
        }, 1500);
      }
    });
  }

  // 7. Dynamic GPS Coords simulator in Footer
  const footerCoords = document.querySelector(".live-coords");
  if (footerCoords) {
    setInterval(() => {
      const lat = (34.0522 + (Math.random() - 0.5) * 0.0005).toFixed(6);
      const lng = (-118.2437 + (Math.random() - 0.5) * 0.0005).toFixed(6);
      footerCoords.innerText = `LAT: ${lat}° N | LNG: ${lng}° W`;
    }, 3000);
  }
});
