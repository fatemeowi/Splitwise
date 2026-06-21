// js/auth.js

// ===================================================
// توابع شبیه‌سازی (mock) — بعداً با fetch واقعی به بک‌اند جایگزین می‌شن
// ===================================================

function mockLogin(email, password) {
  if (email === 'test@test.com' && password === '1234') {
    return { success: true, name: 'آرمان رضایی' };
  }
  return { success: false };
}

function mockRegister(name, email, password) {
  console.log('ثبت‌نام شد:', name, email, password);
  return { success: true };
}

// ===================================================
// منطق صفحه ورود (فقط اگه این عنصرها توی صفحه باشن اجرا می‌شه)
// ===================================================

const loginEmailInput = document.querySelector('input[type="email"]');
const loginPasswordInput = document.querySelector('input[type="password"]');
const loginButton = document.querySelector('.btn-primary');

// چک می‌کنیم که توی صفحه ثبت‌نام نباشیم (یعنی فیلد نام وجود نداشته باشه)
const isRegisterPage = document.querySelector('#name') !== null;

if (!isRegisterPage && loginButton) {
  loginButton.addEventListener('click', function (event) {
    event.preventDefault();

    const email = loginEmailInput.value;
    const password = loginPasswordInput.value;

    if (email === '' || password === '') {
      alert('لطفاً ایمیل و رمز عبور رو وارد کن');
      return;
    }

    const result = mockLogin(email, password);

    if (result.success) {
      alert('خوش آمدی ' + result.name);
      // وقتی app.html رو ساختی این خط رو فعال کن:
      // window.location.href = 'app.html';
    } else {
      alert('ایمیل یا رمز عبور اشتباهه');
    }
  });
}

// ===================================================
// منطق صفحه ثبت‌نام (فقط اگه این عنصرها توی صفحه باشن اجرا می‌شه)
// ===================================================

if (isRegisterPage) {
  const nameInput = document.querySelector('#name');
  const emailInput = document.querySelector('#email');
  const passwordInput = document.querySelector('#password');
  const confirmInput = document.querySelector('#confirm-password');
  const registerButton = document.querySelector('.btn-primary');

  registerButton.addEventListener('click', function (event) {
    event.preventDefault();

    const name = nameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    if (name === '' || email === '' || password === '' || confirmPassword === '') {
      alert('همه فیلدها رو پر کن');
      return;
    }

    if (password !== confirmPassword) {
      alert('رمز عبور و تکرارش یکی نیست');
      return;
    }

    if (password.length < 6) {
      alert('رمز عبور باید حداقل ۶ کاراکتر باشه');
      return;
    }

    const result = mockRegister(name, email, password);

    if (result.success) {
      alert('ثبت‌نام موفق بود!');
      window.location.href = 'index.html';
    }
  });
}