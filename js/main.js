/* Anāmaya Sūtram - Pure Vanilla JS Logic */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // 2. Accordion Functionality for FAQs
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 3. Registration / Enquiry Modal
  const modalOverlay = document.getElementById('registrationModal');
  const closeModalBtn = document.getElementById('closeModal');

  window.openModal = function (batchName) {
    if (modalOverlay) {
      if (batchName) {
        const select = document.getElementById('preferredBatch');
        if (select) {
          for (let i = 0; i < select.options.length; i++) {
            if (select.options[i].value.toLowerCase().includes(batchName.toLowerCase())) {
              select.selectedIndex = i;
              break;
            }
          }
        }
      }
      modalOverlay.classList.add('open');
    }
  };

  window.closeModal = function () {
    if (modalOverlay) {
      modalOverlay.classList.remove('open');
    }
  };

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Form Submit Simulation
  const form = document.getElementById('registrationForm');
  const successBox = document.getElementById('registrationSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName')?.value || 'Practitioner';
      const userNameElem = document.getElementById('userNameSuccess');
      if (userNameElem) userNameElem.textContent = name;

      form.style.display = 'none';
      if (successBox) successBox.style.display = 'block';
    });
  }

  // 5. Sandhi Prana Timeline Tabs
  window.switchTimelineTab = function (phaseIdx) {
    const tabs = document.querySelectorAll('.timeline-tab-btn');
    const contents = document.querySelectorAll('.timeline-phase-content');

    tabs.forEach((tab, idx) => {
      if (idx === phaseIdx) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    contents.forEach((c, idx) => {
      if (idx === phaseIdx) {
        c.style.display = 'block';
      } else {
        c.style.display = 'none';
      }
    });
  };
});
