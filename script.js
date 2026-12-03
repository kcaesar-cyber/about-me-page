// MENU BUTTON - works on all pages
const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');
if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mainNav.style.display === 'block';
    mainNav.style.display = isOpen ? 'none' : 'block';
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
}

// ADVICE BUTTON - separate, runs even if form code has an error
const jokeBtn = document.getElementById('jokeBtn');
const apiResult = document.getElementById('apiResult');
if (jokeBtn && apiResult) {
  jokeBtn.addEventListener('click', () => {
    apiResult.textContent = 'Button clicked - loading advice...';
    fetch('https://api.adviceslip.com/advice', { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) { throw new Error('API returned an error: ' + response.status); }
        return response.json();
      })
      .then((data) => {
        apiResult.innerHTML = '<strong>Advice:</strong><br>' + data.slip.advice;
      })
      .catch((error) => {
        apiResult.textContent = 'Could not load advice. Please try again. Error: ' + error.message;
      });
  });
}

// CONTACT FORM - only runs on Home page
const form = document.getElementById('contactForm');
if (form) {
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
    if (input) {
      input.addEventListener('input', () => {
        clearError(input, errorId);
        document.getElementById('formSuccess').textContent = '';
      });
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let isValid = true;
    document.getElementById('formSuccess').textContent = '';
    if (fullName.value.trim() === '') { showError(fullName, 'fullNameError', 'Full Name is required.'); isValid = false; }
    if (email.value.trim() === '') { showError(email, 'emailError', 'Email is required.'); isValid = false; }
    if (phone.value.trim() === '') { showError(phone, 'phoneError', 'Phone is required.'); isValid = false; }
    if (message.value.trim() === '') { showError(message, 'messageError', 'Message is required.'); isValid = false; }
    if (email.value.trim() !== '' && !email.value.includes('@')) { showError(email, 'emailError', 'Email must contain @.'); isValid = false; }
    if (isValid) { document.getElementById('formSuccess').textContent = 'Success! Form passed validation.'; }
  });
}