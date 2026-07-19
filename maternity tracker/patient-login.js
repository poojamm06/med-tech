/* ================================================================
   MindPulse – Maternity Tracker
   Patient Login Page — Interactive Script
   ================================================================ */

document.addEventListener('DOMContentLoaded', function () {
  // Initialize Page Component Operations
  initPasswordVisibilityToggle();
  initRememberMeOption();
  initLoginFormValidation();
});

/**
 * 1. PASSWORD VISIBILITY TOGGLE
 * Enables switching visibility on the password input field.
 */
function initPasswordVisibilityToggle() {
  const toggleBtn = document.getElementById('btn-toggle-pw');
  const passwordInput = document.getElementById('input-password');

  if (!toggleBtn || !passwordInput) return;

  toggleBtn.addEventListener('click', function () {
    const isPasswordType = passwordInput.type === 'password';
    passwordInput.type = isPasswordType ? 'text' : 'password';

    const iconSpan = this.querySelector('.material-symbols-outlined');
    if (iconSpan) {
      iconSpan.textContent = isPasswordType ? 'visibility_off' : 'visibility';
    }

    // Keep focus inside input for assistive screen readers
    passwordInput.focus();
  });
}

/**
 * 2. REMEMBER ME (localStorage persistence)
 * Recalls the cached patient email if selected on a previous login.
 */
function initRememberMeOption() {
  const rememberCheckbox = document.getElementById('remember-me');
  const emailInput = document.getElementById('input-email');

  if (!rememberCheckbox || !emailInput) return;

  const storedEmailValue = localStorage.getItem('mp_remembered_patient_email');
  if (storedEmailValue) {
    emailInput.value = storedEmailValue;
    rememberCheckbox.checked = true;

    // Trigger placeholder reflow for floating labels
    emailInput.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

/**
 * 3. LOGIN FORM VALIDATION & SECURE PROCESS SIMULATOR
 * Validates entries and triggers transitions during connection.
 */
function initLoginFormValidation() {
  const formEl = document.getElementById('login-form');
  const emailInput = document.getElementById('input-email');
  const passwordInput = document.getElementById('input-password');
  const submitButton = document.getElementById('btn-login');

  if (!formEl || !submitButton) return;

  const emailErrorMsg = document.getElementById('error-email');
  const passwordErrorMsg = document.getElementById('error-password');

  // Simple clean email validation regex pattern
  const emailValidationRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Real-time input error removal handlers
  if (emailInput) {
    emailInput.addEventListener('input', () => removeFieldError('email'));
  }
  if (passwordInput) {
    passwordInput.addEventListener('input', () => removeFieldError('password'));
  }

  // Handle Form Submission
  formEl.addEventListener('submit', function (e) {
    e.preventDefault();

    // Reset previous validations
    removeFieldError('email');
    removeFieldError('password');

    const emailValue = emailInput ? emailInput.value.trim() : '';
    const passwordValue = passwordInput ? passwordInput.value : '';
    let isFormValid = true;

    // Validate email constraints
    if (!emailValue) {
      displayFieldError('email', 'Please enter your email address.');
      isFormValid = false;
    } else if (!emailValidationRegex.test(emailValue)) {
      displayFieldError('email', 'Please enter a valid email address.');
      isFormValid = false;
    }

    // Validate password constraints
    if (!passwordValue) {
      displayFieldError('password', 'Please enter your password.');
      isFormValid = false;
    } else if (passwordValue.length < 6) {
      displayFieldError('password', 'Password must be at least 6 characters.');
      isFormValid = false;
    }

    // Form invalid: issue notification toast alert
    if (!isFormValid) {
      triggerToastNotification('Please correct the validation errors below.', 'error');
      return;
    }

    // Proceed with secure credentials verification mock
    executePatientAuthentication(emailValue, passwordValue);
  });

  /** Display validation errors inline with animations */
  function displayFieldError(fieldName, message) {
    const inputElement = fieldName === 'email' ? emailInput : passwordInput;
    const errorContainer = fieldName === 'email' ? emailErrorMsg : passwordErrorMsg;

    if (inputElement) {
      inputElement.classList.add('has-error');

      // Visual shake indicator
      const inputWrap = inputElement.closest('.field-wrap');
      if (inputWrap) {
        inputWrap.classList.remove('shake');
        void inputWrap.offsetHeight; // Reset browser animation reflow
        inputWrap.classList.add('shake');
      }
    }

    if (errorContainer) {
      errorContainer.textContent = message;
      errorContainer.classList.add('visible');
    }
  }

  /** Reset error layouts */
  function removeFieldError(fieldName) {
    const inputElement = fieldName === 'email' ? emailInput : passwordInput;
    const errorContainer = fieldName === 'email' ? emailErrorMsg : passwordErrorMsg;

    if (inputElement) {
      inputElement.classList.remove('has-error');
    }

    if (errorContainer) {
      errorContainer.classList.remove('visible');
      errorContainer.textContent = '';
    }
  }

  /** Secure Care Portal connection mock */
  function executePatientAuthentication(email, password) {
    const btnTextSpan = submitButton.querySelector('.btn-login-text');

    // Toggle button loader UI
    submitButton.disabled = true;
    submitButton.classList.add('is-loading');

    if (btnTextSpan) btnTextSpan.textContent = 'Connecting…';
    triggerToastNotification('Securing portal tunnel connection…', 'success');

    setTimeout(function () {
      if (btnTextSpan) btnTextSpan.textContent = 'Verifying credentials…';
      triggerToastNotification('Verifying patient identity keys…', 'success');

      setTimeout(function () {
        if (btnTextSpan) btnTextSpan.textContent = 'Entering Portal…';
        triggerToastNotification('Retrieving maternity history dashboards…', 'success');

        setTimeout(function () {
          // Finalize authentication handshake
          submitButton.classList.remove('is-loading');
          if (btnTextSpan) btnTextSpan.textContent = 'Welcome!';

          triggerToastNotification('Access authorized. Accessing dashboard…', 'success');

          // Handle Remember Me credentials saving
          const rememberMeCheck = document.getElementById('remember-me');
          if (rememberMeCheck && rememberMeCheck.checked) {
            localStorage.setItem('mp_remembered_patient_email', email);
          } else {
            localStorage.removeItem('mp_remembered_patient_email');
          }

          // Mock redirect to system homepage
          setTimeout(function () {
            const parsedName = email.split('@')[0];
            window.location.href = '../medical-main/index.html?user=' +
              encodeURIComponent(parsedName) + '&role=maternity';
          }, 1000);

        }, 1000);
      }, 1000);
    }, 800);
  }
}

/**
 * 4. TOAST NOTIFICATIONS UTILITY
 * Renders clinical connection alerts on the portal page card.
 */
function triggerToastNotification(message, type) {
  const toastArea = document.getElementById('toast');
  if (!toastArea) return;

  // Clear existing timeouts
  if (window._toastTimerReference) {
    clearTimeout(window._toastTimerReference);
    window._toastTimerReference = null;
  }

  // Clear classes
  toastArea.className = 'toast toast--hidden';
  void toastArea.offsetHeight; // Force browser animation reflow

  // Apply state type class
  if (type === 'error') {
    toastArea.classList.add('toast--error');
  } else {
    toastArea.classList.add('toast--success');
  }

  toastArea.textContent = message;

  // Trigger reveal
  toastArea.classList.remove('toast--hidden');
  toastArea.classList.add('toast--visible');

  // Autoclear error notifications
  if (type === 'error') {
    window._toastTimerReference = setTimeout(function () {
      toastArea.classList.remove('toast--visible');
      toastArea.classList.add('toast--hidden');
    }, 4500);
  }
}
