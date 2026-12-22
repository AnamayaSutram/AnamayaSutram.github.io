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

  // 4. Testimonials Slider
  const TESTIMONIALS = [
    {
      quote: "For a long time, my knees felt quite stiff and bending them was difficult. With regular practice and Mamta's patient guidance, I can now bend my knees much more comfortably and sit in Sukhasana. I have also felt more energetic after the sessions. What I appreciate most is the simple explanation of each practice and the caring, supportive approach throughout.",
      name: "Aparna K.",
      role: "Mumbai",
      batch: "Attended: Sandhi Prana",
      avatar: "doodles/vrksasana_gold.png"
    },
    {
      quote: "Due to stiffness in my joints, everyday was painful and limited. Walking was painful... every step my knee used to pain. Now I am able to walk for 10–15 minutes without pain. Thanks to your efforts and the personalised programme structure, I have started experiencing brighter days... more to go.",
      name: "Amitha S.",
      role: "Housewife",
      batch: "Attended: Sandhi Prana",
      avatar: "doodles/Vidharba_gold.png"
    },
    {
      quote: "I lost 1.5 kg in the first month, 2.8 kg in the second and 5 kg in the third! I'm sooo happy with my progress! I'm so much better at focusing on my breath now. Earlier, my mind would wander after just a couple of breaths. Now I can stay with my breathing for a few minutes.",
      name: "Bela Parvi",
      role: "West Bengal",
      batch: "Attended: Shwāsa Prāṇa",
      avatar: "doodles/Bal_gold.png"
    },
    {
      quote: "Wonderful practice session. I felt calmer and more relaxed, and my stress eased. I had shoulder pain before the session, and now it's gone. I feel lighter and more energetic. This visualisation session helped me let go of feelings I'd been holding on to for a long time. My mind felt clearer, and I felt lighter. Thank you again.",
      name: "Priya P.",
      role: "",
      batch: "Attended: Shwāsa Prāṇa",
      avatar: "doodles/Nav_gold.png"
    }
  ];

  let currentTestimonialIdx = 0;

  window.nextTestimonial = function () {
    currentTestimonialIdx = (currentTestimonialIdx + 1) % TESTIMONIALS.length;
    updateTestimonial();
  };

  window.prevTestimonial = function () {
    currentTestimonialIdx = (currentTestimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    updateTestimonial();
  };

  function updateTestimonial() {
    const t = TESTIMONIALS[currentTestimonialIdx];
    const qElem = document.getElementById('testimonialQuote');
    const nElem = document.getElementById('testimonialName');
    const rElem = document.getElementById('testimonialRole');
    const bElem = document.getElementById('testimonialBatch');
    const aElem = document.getElementById('testimonialAvatar');
    const cElem = document.getElementById('testimonialCounter');

    if (qElem) qElem.textContent = `"${t.quote}"`;
    if (nElem) nElem.textContent = t.name;
    if (rElem) rElem.textContent = t.role;
    if (bElem) bElem.textContent = t.batch;
    if (aElem) aElem.src = t.avatar;
    if (cElem) cElem.textContent = `${currentTestimonialIdx + 1} / ${TESTIMONIALS.length}`;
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
