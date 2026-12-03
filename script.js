// 1. MENU BUTTON - changes page without reloading
const menuBtn = document.querySelector('#menu-btn');
const mainNav = document.querySelector('#main-nav');
if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('nav-open');
    menuBtn.setAttribute('aria-expanded', mainNav.classList.contains('nav-open'));
  });
}

// 2. PROJECT FILTER - changes page without reloading
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.card');
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    projectCards.forEach((card) => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// 3. FORM VALIDATION - no alert(), errors in the page
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    let hasError = false;
    const fields = ['name', 'email', 'message'];
    fields.forEach((id) => {
      const input = document.querySelector('#' + id);
      const error = document.querySelector('#' + id + '-error');
      let bad = false;
      if (id === 'email') { bad = !input.value.includes('@'); }
      else { bad = !input.value.trim(); }
      if (bad) { error.hidden = false; input.setAttribute('aria-invalid', 'true'); hasError = true; }
      else { error.hidden = true; input.setAttribute('aria-invalid', 'false'); }
    });
    if (hasError) { event.preventDefault(); }
  });
  // Clear error when user fixes it
  ['name', 'email', 'message'].forEach((id) => {
    const input = document.querySelector('#' + id);
    const error = document.querySelector('#' + id + '-error');
    if (input && error) {
      input.addEventListener('input', () => {
        if (input.value.trim()) { error.hidden = true; input.setAttribute('aria-invalid', 'false'); }
      });
    }
  });
}

// 4. API FETCH - Bonus, live joke
const jokeBox = document.querySelector('#joke-box');
const jokeBtn = document.querySelector('#joke-btn');
if (jokeBox && jokeBtn) {
  jokeBtn.addEventListener('click', () => {
    jokeBox.textContent = 'Loading...';
    fetch('https://official-joke-api.appspot.com/random_joke')
      .then((r) => r.json())
      .then((data) => { jokeBox.textContent = data.setup + ' ' + data.punchline; })
      .catch(() => { jokeBox.textContent = 'Could not load a joke. Please try again.'; });
  });
}
// CONTACT FORM VALIDATION + FETCH - paste at bottom of script.js
const form = document.getElementById('contactForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const message = document.getElementById('message');

function showError(input, errorId, text) {
  document.getElementById(errorId).textContent = text;
  input.classList.add('invalid');
}
function clearError(input, errorId) {
  document.getElementById(errorId).textContent = '';
  input.classList.remove('invalid');
}

[[fullName, 'fullNameError'], [email, 'emailError'], [phone, 'phoneError'], [message, 'messageError']].forEach(([input, errorId]) => {
  input.addEventListener('input', () => {
    clearError(input, errorId);
    document.getElementById('formSuccess').textContent = '';
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let isValid = true;
  document.getElementById('formSuccess').textContent = '';

  if (fullName.value.trim() === '') { showError(fullName, 'fullNameError', 'Full Name is required.'); isValid = false; }
  if (email.value.trim() === '') { showError(email, 'emailError', 'Email is required.'); isValid = false; }
  if (phone.value.trim() === '') { showError(phone, 'phoneError', 'Phone is required.'); isValid = false; }
  if (message.value.trim() === '') { showError(message, 'messageError', 'Message is required.'); isValid = false; }

  if (email.value.trim() !== '' && !email.value.includes('@')) {
    showError(email, 'emailError', 'Email must contain @.');
    isValid = false;
  }

  if (isValid) {
    document.getElementById('formSuccess').textContent = 'Success! Form passed validation.';
  }
});

const jokeBtn = document.getElementById('jokeBtn');
const apiResult = document.getElementById('apiResult');

jokeBtn.addEventListener('click', () => {
  apiResult.textContent = 'Loading joke...';
  fetch('https://official-joke-api.appspot.com/random_joke')
    .then((response) => {
      if (!response.ok) {
        throw new Error('API returned an error: ' + response.status);
      }
      return response.json();
    })
    .then((data) => {
      apiResult.innerHTML = '<strong>' + data.setup + '</strong><br>' + data.punchline;
    })
    .catch((error) => {
      apiResult.textContent = 'Could not load a joke. Please try again. Error: ' + error.message;
    });
});