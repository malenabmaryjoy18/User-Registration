document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('regForm');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'firstName', errId: 'firstNameErr', check: v => v.trim() !== '' },
      { id: 'lastName',  errId: 'lastNameErr',  check: v => v.trim() !== '' },
      { id: 'email',     errId: 'emailErr',     check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: 'username',  errId: 'usernameErr',  check: v => v.trim() !== '' },
      { id: 'gender',    errId: 'genderErr',    check: v => v !== '' },
      { id: 'phone',     errId: 'phoneErr',     check: v => v.trim() !== '' },
      { id: 'password',  errId: 'passwordErr',  check: v => v.length >= 6 },
    ];

    fields.forEach(function (f) {
      const el  = document.getElementById(f.id);
      const err = document.getElementById(f.errId);
      el.classList.remove('error');
      err.classList.remove('show');
      if (!f.check(el.value)) {
        el.classList.add('error');
        err.classList.add('show');
        valid = false;
      }
    });

    const pass    = document.getElementById('password');
    const confirm = document.getElementById('confirm');
    const confErr = document.getElementById('confirmErr');
    confirm.classList.remove('error');
    confErr.classList.remove('show');
    if (confirm.value !== pass.value || confirm.value === '') {
      confirm.classList.add('error');
      confErr.classList.add('show');
      valid = false;
    }

    if (!valid) return;

    showToast('Account created successfully!');
    form.reset();
  });

  document.querySelectorAll('input, select').forEach(function (el) {
    el.addEventListener('input', function () { this.classList.remove('error'); });
  });
});

let timer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('show'), 3000);
}
