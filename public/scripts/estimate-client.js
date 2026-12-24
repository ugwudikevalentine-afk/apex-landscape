document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.estimate-form');
  if (!form) return;

  form.setAttribute('novalidate', 'true');

  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const checkboxes = form.querySelectorAll('input[name="services"]');
  const errorSummary = document.querySelector('.error-summary');
  const summaryList = document.querySelector('.error-summary-list');

  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  const phoneRegex = /^[\d\s()\-+.]{7,30}$/;

  function clearErrors() {
    form.querySelectorAll('.field-error').forEach((el) => el.remove());
    form.querySelectorAll('.has-error').forEach((el) => {
      el.classList.remove('has-error');
      el.removeAttribute('aria-invalid');
    });
    if (errorSummary) errorSummary.hidden = true;
    if (summaryList) summaryList.innerHTML = '';
  }

  function addError(inputEl, msg) {
    if (inputEl) {
      inputEl.classList.add('has-error');
      inputEl.setAttribute('aria-invalid', 'true');
      const err = document.createElement('div');
      err.className = 'field-error';
      err.textContent = msg;
      inputEl.parentNode.appendChild(err);
    }
    if (summaryList) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = inputEl ? '#' + inputEl.id : '#services-fieldset';
      a.textContent = msg;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if (inputEl) inputEl.focus();
      });
      li.appendChild(a);
      summaryList.appendChild(li);
    }
  }

  form.addEventListener('submit', (e) => {
    clearErrors();
    const errors = [];

    if (!fullName || !fullName.value.trim()) {
      errors.push({ el: fullName, msg: 'Full name is required.' });
    }

    if (!email || !email.value.trim()) {
      errors.push({ el: email, msg: 'Email address is required.' });
    } else if (!emailRegex.test(email.value.trim())) {
      errors.push({ el: email, msg: 'Please provide a valid email address.' });
    }

    if (phone && phone.value.trim()) {
      const digits = phone.value.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15 || !phoneRegex.test(phone.value.trim())) {
        errors.push({ el: phone, msg: 'Please provide a valid phone number (7-15 digits).' });
      }
    }

    let checkedCount = 0;
    checkboxes.forEach((cb) => { if (cb.checked) checkedCount++; });
    if (checkedCount === 0) {
      const fs = document.getElementById('services-fieldset') || form.querySelector('.checkbox-group');
      errors.push({ el: fs, msg: 'Please select at least one service of interest.' });
    }

    if (errors.length > 0) {
      e.preventDefault();
      errors.forEach((err) => addError(err.el, err.msg));
      if (errorSummary) {
        errorSummary.hidden = false;
        errorSummary.focus();
        errorSummary.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});