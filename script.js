const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');
if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mainNav.style.display === 'block';
    mainNav.style.display = isOpen ? 'none' : 'block';
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
}
const jokeBtn = document.getElementById('jokeBtn');
const apiResult = document.getElementById('apiResult');
if (jokeBtn && apiResult) {
  jokeBtn.addEventListener('click', () => {
    apiResult.textContent = 'Button clicked - loading advice...';
    fetch('https://api.adviceslip.com/advice', { cache: 'no-cache' })
      .then((response) => { if (!response.ok) { throw new Error('API returned an error: ' + response.status); } return response.json(); })
      .then((data) => { apiResult.innerHTML = '<strong>Advice:</strong><br>' + data.slip.advice; })
      .catch((error) => { apiResult.textContent = 'Could not load advice. Please try again. Error: ' + error.message; });
  });
}
const form = document.getElementById('contactForm');
if (form) {
  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const message = document.getElementById('message');
  function showError(input, errorId, text) { document.getElementById(errorId).textContent = text; input.classList.add('invalid'); }
  function clearError(input, errorId) { document.getElementById(errorId).textContent = ''; input.classList.remove('invalid'); }
  [[fullName, 'fullNameError'], [email, 'emailError'], [phone, 'phoneError'], [message, 'messageError']].forEach(([input, errorId]) => {
    if (input) { input.addEventListener('input', () => { clearError(input, errorId); document.getElementById('formSuccess').textContent = ''; }); }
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
// WEATHER - PASTE THIS AT THE VERY BOTTOM OF script.js
const weatherBtn = document.getElementById('weatherBtn');
const weatherResult = document.getElementById('weatherResult');
if (weatherBtn && weatherResult) {
  weatherBtn.addEventListener('click', () => {
    weatherResult.textContent = 'Loading weather...';
    function loadWeather(lat, lon, label) {
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&temperature_unit=fahrenheit`)
        .then((r) => { if (!r.ok) throw new Error('Weather API error: ' + r.status); return r.json(); })
        .then((data) => { weatherResult.innerHTML = `<strong>${label}</strong><br>Temp: ${data.current.temperature_2m}°F<br>Weather code: ${data.current.weather_code}`; })
        .catch((e) => { weatherResult.textContent = 'Could not load weather. ' + e.message; });
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => loadWeather(pos.coords.latitude, pos.coords.longitude, 'Your Location'),
        () => loadWeather(40.7128, -74.0060, 'New York City - fallback because location was denied'),
        { timeout: 5000 }
      );
    } else { loadWeather(40.7128, -74.0060, 'New York City - fallback'); }
  });
}
// WEATHER - works with location OR typed city, no sharing required
const weatherBtn = document.getElementById('weatherBtn');
const cityWeatherBtn = document.getElementById('cityWeatherBtn');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');

function loadWeather(lat, lon, label) {
  weatherResult.textContent = 'Loading weather for ' + label + '...';
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&temperature_unit=fahrenheit`)
    .then((r) => { if (!r.ok) throw new Error('Weather API error: ' + r.status); return r.json(); })
    .then((data) => { weatherResult.innerHTML = `<strong>${label}</strong><br>Temp: ${data.current.temperature_2m}°F<br>Weather code: ${data.current.weather_code}`; })
    .catch((e) => { weatherResult.textContent = 'Could not load weather. ' + e.message; });
}

if (weatherBtn && weatherResult) {
  weatherBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => loadWeather(pos.coords.latitude, pos.coords.longitude, 'Your Location'),
        () => { weatherResult.textContent = 'Location denied. No problem - type a city below instead.'; }
      );
    } else {
      weatherResult.textContent = 'Location is not supported. Type a city below instead.';
    }
  });
}

if (cityWeatherBtn && cityInput && weatherResult) {
  cityWeatherBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city === '') { weatherResult.textContent = 'Please type a city first, like New York.'; return; }
    weatherResult.textContent = 'Looking up ' + city + '...';
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
      .then((r) => { if (!r.ok) throw new Error('City lookup error: ' + r.status); return r.json(); })
      .then((data) => {
        if (!data.results || data.results.length === 0) { weatherResult.textContent = 'City not found. Try another spelling.'; return; }
        const place = data.results[0];
        loadWeather(place.latitude, place.longitude, place.name + ', ' + (place.admin1 || ''));
      })
      .catch((e) => { weatherResult.textContent = 'Could not find that city. ' + e.message; });
  });
}