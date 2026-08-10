/* ==========================================================================
   ORBIT — Form Handling (client-side demo submit)
   ========================================================================== */

export function initForms() {
  document.querySelectorAll('[data-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      form.style.display = 'none';
      const success = form.parentElement.querySelector('.form-success');
      if (success) success.classList.add('is-visible');
    });
  });
}
