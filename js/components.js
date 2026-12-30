// Reusable Header Component
function renderHeader() {
  const headerHTML = `
    <!-- Header / Navigation Bar -->
    <header class="navbar">
      <div class="container nav-container">
        <!-- Left Brand Title & Subtitle with Line -->
        <a href="index.html" class="nav-brand-screenshot">
          <span class="nav-brand-title">Anāmaya Sūtram</span>
          <span class="nav-brand-tagline">YOUR INNER ALCHEMY</span>
        </a>

        <!-- Desktop Navigation Links -->
        <ul class="nav-links">
          <li><a href="index.html" class="nav-link ${getCurrentPage() === 'index' ? 'active' : ''}">Home</a></li>
          <li><a href="about.html" class="nav-link ${getCurrentPage() === 'about' ? 'active' : ''}">About</a></li>
          <li><a href="instructor.html" class="nav-link ${getCurrentPage() === 'instructor' ? 'active' : ''}">Meet the Instructor</a></li>
          <li><a href="resources.html" class="nav-link ${getCurrentPage() === 'resources' ? 'active' : ''}">Resources</a></li>
          <li><a href="index.html#testimonials" class="nav-link ${getCurrentPage() === 'testimonials' ? 'active' : ''}">Testimonials</a></li>
          <li><a href="faq.html" class="nav-link ${getCurrentPage() === 'faq' ? 'active' : ''}">FAQs</a></li>
        </ul>

        <!-- Right Header Actions (WhatsApp, Instagram, Purple Begin Your Assessment Button) -->
        <div class="nav-right-actions">
          <a href="https://wa.me/919561365411" target="_blank" rel="noopener noreferrer" class="social-pill"
            aria-label="WhatsApp">
            <svg viewBox="0 0 24 24">
              <path
                d="M12.031 2c-5.514 0-9.969 4.456-9.969 9.969 0 1.761.459 3.477 1.334 4.988l-1.396 5.109 5.234-1.373c1.458.799 3.104 1.22 4.797 1.22 5.513 0 9.968-4.456 9.968-9.969s-4.455-9.969-9.968-9.969zm5.836 14.173c-.244.687-1.42 1.312-1.969 1.393-.526.078-1.2.112-3.411-.806-2.825-1.173-4.646-4.043-4.786-4.23-.14-.188-1.139-1.517-1.139-2.894 0-1.377.722-2.054.98-2.335.258-.282.562-.352.75-.352.188 0 .375 0 .539.009.174.009.407-.066.637.487.244.586.834 2.033.906 2.18.072.146.12.318.024.506-.096.188-.144.305-.287.474-.143.169-.301.377-.43.506-.143.143-.292.299-.126.584.166.285.736 1.214 1.58 1.966 1.085.967 2.001 1.267 2.286 1.408.285.141.452.12.619-.072.167-.192.716-.834.906-1.119.189-.285.378-.238.636-.144.258.094 1.637.772 1.918.913.281.141.469.211.539.329.07.117.07.682-.174 1.369z" />
            </svg>
          </a>
          <a href="https://www.instagram.com/anamayasutram/" target="_blank" rel="noopener noreferrer" class="social-pill"
            aria-label="Instagram">
            <svg viewBox="0 0 24 24">
              <path
                d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="https://forms.gle/iVX7P1jNjBqUxD1g9" target="_blank" rel="noopener noreferrer" class="btn btn-purple">Begin Your Assessment</a>
        </div>

        <button class="hamburger" aria-label="Toggle navigation">☰</button>
      </div>
    </header>

    <!-- Mobile Dropdown Menu -->
    <div class="mobile-menu">
      <ul class="mobile-nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="instructor.html">Meet the Instructor</a></li>
        <li><a href="resources.html">Resources</a></li>
        <li><a href="index.html#testimonials">Testimonials</a></li>
        <li><a href="faq.html">FAQs</a></li>
        <li><a href="https://forms.gle/iVX7P1jNjBqUxD1g9" target="_blank" rel="noopener noreferrer" class="btn btn-purple" style="width: 100%; margin-top: 12px;">Begin Your Assessment</a></li>
      </ul>
    </div>
  `;
  
  return headerHTML;
}

// Reusable Footer Component
function renderFooter() {
  const footerHTML = `
    <!-- Footer -->
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="nav-brand-screenshot" style="margin-bottom: 16px;">
              <span class="nav-brand-title">Anāmaya Sūtram</span>
              <span class="nav-brand-tagline">YOUR INNER ALCHEMY</span>
            </a>
          </div>

          <div>
            <h4
              style="font-family: var(--font-heading); font-size: 1.25rem; color: var(--color-purple); margin-bottom: 16px;">
              Connect</h4>
            <p style="font-size: 0.92rem; color: rgba(43,43,43,0.85); margin-bottom: 8px;">✉ contact@anamayasutram.com</p>
            <a href="https://wa.me/919561365411" target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: rgba(43,43,43,0.85); display: inline-flex; align-items: center; gap: 6px; font-size: 0.92rem;">
              <svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: currentColor;">
                <path d="M12.031 2c-5.514 0-9.969 4.456-9.969 9.969 0 1.761.459 3.477 1.334 4.988l-1.396 5.109 5.234-1.373c1.458.799 3.104 1.22 4.797 1.22 5.513 0 9.968-4.456 9.968-9.969s-4.455-9.969-9.968-9.969zm5.836 14.173c-.244.687-1.42 1.312-1.969 1.393-.526.078-1.2.112-3.411-.806-2.825-1.173-4.646-4.043-4.786-4.23-.14-.188-1.139-1.517-1.139-2.894 0-1.377.722-2.054.98-2.335.258-.282.562-.352.75-.352.188 0 .375 0 .539.009.174.009.407-.066.637.487.244.586.834 2.033.906 2.18.072.146.12.318.024.506-.096.188-.144.305-.287.474-.143.169-.301.377-.43.506-.143.143-.292.299-.126.584.166.285.736 1.214 1.58 1.966 1.085.967 2.001 1.267 2.286 1.408.285.141.452.12.619-.072.167-.192.716-.834.906-1.119.189-.285.378-.238.636-.144.258.094 1.637.772 1.918.913.281.141.469.211.539.329.07.117.07.682-.174 1.369z"/>
              </svg>
              +91 95613 65411
            </a>
          </div>
        </div>

        <div class="footer-bottom">
          <div>© 2026 Anāmaya Sūtram. All rights reserved.</div>
          <div>Crafted with peace &amp; mindfulness ✦</div>
        </div>
      </div>
    </footer>
  `;
  
  return footerHTML;
}

// Get current page for active link highlighting
function getCurrentPage() {
  const path = window.location.pathname;
  if (path.includes('index')) return 'index';
  if (path.includes('about')) return 'about';
  if (path.includes('instructor')) return 'instructor';
  if (path.includes('resources')) return 'resources';
  if (path.includes('testimonials')) return 'testimonials';
  if (path.includes('faq')) return 'faq';
  return 'index';
}

// Initialize header and footer on page load
document.addEventListener('DOMContentLoaded', function() {
  // This will be called by individual pages if needed
  // Pages can call injectHeaderFooter() to use shared components
});

// Function to inject header and footer into a page
function injectHeaderFooter() {
  const headerContainer = document.querySelector('[data-header-placeholder]');
  const footerContainer = document.querySelector('[data-footer-placeholder]');
  
  if (headerContainer) {
    headerContainer.innerHTML = renderHeader();
    initializeHamburger();
  }
  
  if (footerContainer) {
    footerContainer.innerHTML = renderFooter();
  }
}

// Initialize hamburger menu
function initializeHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      mobileMenu.classList.toggle('open');
    });
  }
}
