function showError(input, message) {
  const group = input.closest('.form-group');
  group.classList.add('invalid');
  group.querySelector('.error').textContent = message;
}

function clearError(input) {
  const group = input.closest('.form-group');
  group.classList.remove('invalid');
  group.querySelector('.error').textContent = '';
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const loginForm = document.getElementById('login-form');

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const message = loginForm.querySelector('.form-message');
    let valid = true;

    clearError(email);
    clearError(password);
    message.textContent = '';

    if (!isEmail(email.value.trim())) {
      showError(email, 'Shkruani një email të vlefshëm.');
      valid = false;
    }

    if (password.value.length < 6) {
      showError(password, 'Fjalëkalimi duhet të ketë të paktën 6 karaktere.');
      valid = false;
    }

    if (valid) {
      message.textContent = 'U kyçët me sukses!';
      loginForm.reset();
    }
  });
}

const registerForm = document.getElementById('register-form');

if (registerForm) {
  registerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const emri = document.getElementById('emri');
    const mbiemri = document.getElementById('mbiemri');
    const email = document.getElementById('email');
    const telefoni = document.getElementById('telefoni');
    const qyteti = document.getElementById('qyteti');
    const password = document.getElementById('password');
    const konfirmo = document.getElementById('konfirmo');
    const kushtet = document.getElementById('kushtet');
    const roli = registerForm.querySelector('input[name="roli"]');
    const roliChecked = registerForm.querySelector('input[name="roli"]:checked');
    const message = registerForm.querySelector('.form-message');
    let valid = true;

    [emri, mbiemri, email, telefoni, qyteti, password, konfirmo, kushtet, roli].forEach(clearError);
    message.textContent = '';

    if (emri.value.trim().length < 2) {
      showError(emri, 'Shkruani emrin.');
      valid = false;
    }

    if (mbiemri.value.trim().length < 2) {
      showError(mbiemri, 'Shkruani mbiemrin.');
      valid = false;
    }

    if (!isEmail(email.value.trim())) {
      showError(email, 'Shkruani një email të vlefshëm.');
      valid = false;
    }

    if (telefoni.value.trim() !== '' && !/^[0-9+ ]{8,16}$/.test(telefoni.value.trim())) {
      showError(telefoni, 'Numri i telefonit nuk është i saktë.');
      valid = false;
    }

    if (qyteti.value === '') {
      showError(qyteti, 'Zgjidhni qytetin.');
      valid = false;
    }

    if (!roliChecked) {
      showError(roli, 'Zgjidhni një nga opsionet.');
      valid = false;
    }

    if (password.value.length < 8) {
      showError(password, 'Fjalëkalimi duhet të ketë të paktën 8 karaktere.');
      valid = false;
    }

    if (konfirmo.value === '' || konfirmo.value !== password.value) {
      showError(konfirmo, 'Fjalëkalimet nuk përputhen.');
      valid = false;
    }

    if (!kushtet.checked) {
      showError(kushtet, 'Duhet të pranoni kushtet e përdorimit.');
      valid = false;
    }

    if (valid) {
      message.textContent = 'Llogaria u krijua me sukses!';
      registerForm.reset();
    }
  });
}
