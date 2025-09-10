// ================================
// Morgan Jestmore News - script.js
// All JS runs after DOM content loads
// ================================
document.addEventListener('DOMContentLoaded', () => {

  // -------------------------
  // 1) Theme (Dark/Light) toggle
  // -------------------------
  const themeToggle = document.getElementById('themeToggle');

  function applyThemeFromStorage() {
    const saved = localStorage.getItem('mj_theme');
    if (saved === 'dark') {
      document.body.classList.add('dark-mode');
      themeToggle.textContent = '☀️ Light Mode';
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      document.body.classList.remove('dark-mode');
      themeToggle.textContent = '🌙 Dark Mode';
      themeToggle.setAttribute('aria-pressed', 'false');
    }
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('mj_theme', isDark ? 'dark' : 'light');
    applyThemeFromStorage();
  });

  // apply theme on load
  applyThemeFromStorage();

  // -------------------------
  // 2) Read More — expand/collapse each news-card's full article
  // -------------------------
  const readMoreButtons = document.querySelectorAll('.readMoreBtn');

  readMoreButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.news-card');
      if (!card) return;
      const full = card.querySelector('.full-article');
      if (!full) return;

      const expanded = full.classList.toggle('expanded');
      // update aria and button label
      full.setAttribute('aria-hidden', expanded ? 'false' : 'true');
      btn.textContent = expanded ? 'Show Less' : 'Read More';
    });
  });

  // -------------------------
  // 3) Custom form validation (real-time + on submit)
  // -------------------------
  const form = document.getElementById('signupForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const formSuccess = document.getElementById('formSuccess');

  // small helper validators
  function isValidName(value) {
    return value.trim().length >= 2;
  }
  function isValidEmail(value) {
    // simple but reliable email regex for basic validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  // real-time validation to remove errors as the user types
  nameInput.addEventListener('input', () => {
    if (isValidName(nameInput.value)) {
      nameError.textContent = '';
      nameInput.removeAttribute('aria-invalid');
    }
  });

  emailInput.addEventListener('input', () => {
    if (isValidEmail(emailInput.value)) {
      emailError.textContent = '';
      emailInput.removeAttribute('aria-invalid');
    }
  });

  // submit handler
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    // reset previous messages
    formSuccess.textContent = '';
    let isValid = true;

    // name
    if (!isValidName(nameInput.value)) {
      nameError.textContent = 'Please enter your full name (at least 2 characters).';
      nameInput.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else {
      nameError.textContent = '';
      nameInput.removeAttribute('aria-invalid');
    }

    // email
    if (!isValidEmail(emailInput.value)) {
      emailError.textContent = 'Please enter a valid email address.';
      emailInput.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else {
      emailError.textContent = '';
      emailInput.removeAttribute('aria-invalid');
    }

    if (!isValid) {
      // focus first invalid field
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // If valid: show success, optionally store subscriber locally (demo)
    formSuccess.textContent = '✅ Subscription successful! Thank you.';
    // simple simulated storage: append to an array in localStorage (demo only)
    try {
      const stored = JSON.parse(localStorage.getItem('mj_subscribers') || '[]');
      stored.push({ name: nameInput.value.trim(), email: emailInput.value.trim(), ts: Date.now() });
      localStorage.setItem('mj_subscribers', JSON.stringify(stored));
    } catch (e) {
      // ignore storage errors
    }

    form.reset();
  });

  // -------------------------
  // 4) Small helpful console message (dev)
  // -------------------------
  console.log('Morgan Jestmore News: JS loaded and ready ✅');
});
