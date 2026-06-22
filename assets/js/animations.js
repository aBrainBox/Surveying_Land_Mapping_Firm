/* Surveying & Land Mapping Firm - GSAP Animation Core */

document.addEventListener("DOMContentLoaded", () => {
  // Graceful degradation check for GSAP availability
  if (typeof gsap !== 'undefined') {
    
    // Register ScrollTrigger if loaded
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 1. General fade-up reveal animation
    gsap.utils.toArray('.gsap-reveal').forEach((elem) => {
      gsap.from(elem, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: elem,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // 2. Staggered fade-up for grids (e.g., service cards, stats)
    const staggerContainers = document.querySelectorAll('.gsap-stagger-container');
    staggerContainers.forEach((container) => {
      const items = container.querySelectorAll('.gsap-stagger-item');
      gsap.from(items, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%'
        }
      });
    });

    // 3. Technical statistics counter animation
    const counters = document.querySelectorAll('.stat-number-val');
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
      
      gsap.fromTo(counter, 
        { innerText: 0 }, 
        {
          innerText: target,
          duration: 2.5,
          ease: 'power1.out',
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: 'top 90%'
          },
          onUpdate: function() {
            // Add custom suffix logic (like + or %)
            const suffix = counter.getAttribute('data-suffix') || '';
            counter.innerText = Math.ceil(counter.innerText) + suffix;
          }
        }
      );
    });

    // 4. Hero Visual elements subtle reveal
    const heroVisual = document.querySelector('.hero-visual-container');
    if (heroVisual) {
      gsap.from(heroVisual, {
        scale: 0.95,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
      });
    }
  }
});
