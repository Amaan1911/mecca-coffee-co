// Mobile navigation, interactive tasting menu tabs, scroll reveal, and mailto order helper

const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Tasting Menu Tabs
const menuTabs = document.querySelectorAll('.menu-tab');
const menuPanels = document.querySelectorAll('.menu-panel');

menuTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-tab');

    menuTabs.forEach((btn) => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-selected', 'false');
    });
    menuPanels.forEach((panel) => panel.classList.remove('is-active'));

    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    const activePanel = document.getElementById(`tab-${target}`);
    if (activePanel) activePanel.classList.add('is-active');
  });
});

// Subtle Scroll Reveal
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Mailto Order Helper
const orderForm = document.getElementById('orderForm');
const formStatus = document.getElementById('formStatus');

if (orderForm && formStatus) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('customerName')?.value?.trim() || '';
    const location = document.getElementById('pickupLocation')?.value || 'Brookside';
    const notes = document.getElementById('orderNotes')?.value?.trim() || '';

    const subject = encodeURIComponent(`Order Inquiry (${location}) - ${name}`);
    const body = encodeURIComponent(
      `Hello Mecca Coffee Company,\n\nName: ${name}\nPreferred Location: ${location}\n\nOrder / Inquiry Details:\n${notes}\n`
    );

    formStatus.textContent = `Opening email draft to meccacoffee@sbcglobal.net for ${location}...`;
    window.location.href = `mailto:meccacoffee@sbcglobal.net?subject=${subject}&body=${body}`;
  });
}
