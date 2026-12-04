document.addEventListener('DOMContentLoaded', () => {
      // Set current copyright year
      document.getElementById('current-year').textContent = new Date().getFullYear();

      // DOM Element References
      const siteHeader = document.getElementById('site-header');
      const hamburgerBtn = document.getElementById('hamburger-btn');
      const navWrapper = document.getElementById('primary-navigation');
      const dropdownItem = document.getElementById('services-dropdown-item');
      const dropdownBtn = document.getElementById('services-dropdown-btn');
      const allNavLinks = document.querySelectorAll('.nav-link[data-nav-section]');
      const dropdownLinks = document.querySelectorAll('.dropdown-link');
      const sections = document.querySelectorAll('main section[id]');

      /* ----------------------------------------------------------------------
         Helper Functions: Open / Close Dropdown & Mobile Menu
         ---------------------------------------------------------------------- */
      function openDropdown() {
        dropdownItem.classList.add('dropdown-open');
        dropdownBtn.setAttribute('aria-expanded', 'true');
      }

      function closeDropdown() {
        dropdownItem.classList.remove('dropdown-open');
        dropdownBtn.setAttribute('aria-expanded', 'false');
      }

      function toggleDropdown() {
        const isOpen = dropdownItem.classList.contains('dropdown-open');
        if (isOpen) {
          closeDropdown();
        } else {
          openDropdown();
        }
      }

      function openMobileMenu() {
        navWrapper.classList.add('mobile-open');
        hamburgerBtn.classList.add('is-active');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
      }

      function closeMobileMenu() {
        navWrapper.classList.remove('mobile-open');
        hamburgerBtn.classList.remove('is-active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        closeDropdown();
      }

      function toggleMobileMenu() {
        const isOpen = navWrapper.classList.contains('mobile-open');
        if (isOpen) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      }

      /* ----------------------------------------------------------------------
         1. Mobile Hamburger Button Click Event
         ---------------------------------------------------------------------- */
      hamburgerBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleMobileMenu();
      });

      /* ----------------------------------------------------------------------
         2. Services Dropdown Toggle Event (Works on Desktop & Mobile Accordion)
         ---------------------------------------------------------------------- */
      dropdownBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleDropdown();
      });

      /* ----------------------------------------------------------------------
         3. Close Dropdown & Mobile Menu on Outside Click
         ---------------------------------------------------------------------- */
      document.addEventListener('click', (event) => {
        // Close Services dropdown if click occurred outside dropdownItem
        if (!dropdownItem.contains(event.target)) {
          closeDropdown();
        }

        // Close Mobile menu drawer if click occurred outside siteHeader
        if (navWrapper.classList.contains('mobile-open') && !siteHeader.contains(event.target)) {
          closeMobileMenu();
        }
      });

      /* ----------------------------------------------------------------------
         4. Keyboard Accessibility: Close Menus on "Escape" Key
         ---------------------------------------------------------------------- */
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          if (dropdownItem.classList.contains('dropdown-open')) {
            closeDropdown();
            dropdownBtn.focus();
          }
          if (navWrapper.classList.contains('mobile-open')) {
            closeMobileMenu();
            hamburgerBtn.focus();
          }
        }
      });

      /* ----------------------------------------------------------------------
         5. Active Link Highlighting & Closing Menus on Link Selection
         ---------------------------------------------------------------------- */
      function setActiveNavSection(sectionId) {
        allNavLinks.forEach((link) => {
          if (link.dataset.navSection === sectionId) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }

      // Standard Top-Level Navigation Links (Home, About, Portfolio, Contact)
      document.querySelectorAll('a.nav-link[data-nav-section]').forEach((link) => {
        link.addEventListener('click', () => {
          const targetSection = link.dataset.navSection;
          setActiveNavSection(targetSection);
          closeDropdown();
          closeMobileMenu();
        });
      });

      // Services Submenu Items (Close dropdown & mobile menu + highlight target card)
      dropdownLinks.forEach((subLink) => {
        subLink.addEventListener('click', () => {
          setActiveNavSection('services');
          closeDropdown();
          closeMobileMenu();

          const targetId = subLink.getAttribute('href').replace('#', '');
          const targetCard = document.getElementById(targetId);
          if (targetCard) {
            targetCard.classList.remove('target-highlight');
            // Force reflow to restart animation cleanly on repeated clicks
            void targetCard.offsetWidth;
            targetCard.classList.add('target-highlight');
            setTimeout(() => {
              targetCard.classList.remove('target-highlight');
            }, 1800);
          }
        });
      });

      // CTA Button in Navbar closes mobile menu if open
      document.querySelector('.nav-cta-btn').addEventListener('click', () => {
        setActiveNavSection('contact');
        closeMobileMenu();
      });

      /* ----------------------------------------------------------------------
         6. Reset Mobile Drawer State When Resizing Back to Desktop (> 900px)
         ---------------------------------------------------------------------- */
      window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && navWrapper.classList.contains('mobile-open')) {
          closeMobileMenu();
        }
      });

      /* ----------------------------------------------------------------------
         7. Sticky Header Shadow & Scroll-Spy Active Section Tracking
         ---------------------------------------------------------------------- */
      function updateScrollState() {
        const scrollPosition = window.scrollY;

        // Add elevated shadow when scrolled down
        if (scrollPosition > 16) {
          siteHeader.classList.add('is-scrolled');
        } else {
          siteHeader.classList.remove('is-scrolled');
        }

        // Determine currently visible section for active nav link highlight
        const scrollOffset = scrollPosition + 140;
        let currentSectionId = 'home';

        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollOffset >= sectionTop && scrollOffset < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
          }
        });

        // Ensure "Contact" activates when scrolled to the bottom of the page
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 20) {
          currentSectionId = 'contact';
        }

        setActiveNavSection(currentSectionId);
      }

      window.addEventListener('scroll', updateScrollState, { passive: true });
      updateScrollState();
    });