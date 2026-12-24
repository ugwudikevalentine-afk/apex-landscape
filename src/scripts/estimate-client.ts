import { validateEstimateForm } from '../lib/validation';
import type { EstimateFormData } from '../lib/types';

function initEstimateClient() {
  const form = document.getElementById('estimate-form') as HTMLFormElement | null;
  if (!form) return;

  form.setAttribute('novalidate', 'true');

  form.addEventListener('submit', async (e) => {
    const formData = new FormData(form);
    const services = formData.getAll('services') as ('landscaping' | 'hardscaping' | 'snow-removal' | 'not-sure')[];

    const data: Partial<EstimateFormData> = {
      fullName: String(formData.get('fullName') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      propertyType: formData.get('propertyType') as any,
      areaNeighborhood: String(formData.get('areaNeighborhood') || ''),
      services,
      projectDescription: String(formData.get('projectDescription') || ''),
      timeline: formData.get('timeline') as any,
      honeypot: String(formData.get('honeypot') || ''),
      timestamp: String(formData.get('timestamp') || '')
    };

    const validation = validateEstimateForm(data);
    if (!validation.isValid) {
      e.preventDefault();
      renderClientErrors(validation.errors);
      return;
    }

    e.preventDefault();
    const submitBtn = document.getElementById('estimate-submit-btn') as HTMLButtonElement | null;
    if (submitBtn) submitBtn.disabled = true;

    try {
      const response = await fetch('/estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (result.success && result.outcome === 'ACCEPTED') {
        window.location.href = '/thank-you';
      } else if (result.outcome === 'DEMO_REFUSAL') {
        alert('Demonstration Mode: Validation passed successfully. In demonstration mode, no email is dispatched.');
        if (submitBtn) submitBtn.disabled = false;
      } else {
        renderClientErrors(result.errors || { form: result.message });
        if (submitBtn) submitBtn.disabled = false;
      }
    } catch {
      form.removeAttribute('novalidate');
      form.submit();
    }
  });

  function renderClientErrors(errors: Record<string, string>) {
    document.querySelectorAll('.field-error-msg').forEach(el => el.remove());
    document.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));

    Object.entries(errors).forEach(([fieldName, message]) => {
      const fieldEl = document.querySelector(`[name="${fieldName}"]`);
      if (fieldEl) {
        const parent = fieldEl.closest('.form-field') || fieldEl.closest('.service-checkboxes');
        if (parent) {
          parent.classList.add('has-error');
          const errorP = document.createElement('p');
          errorP.className = 'field-error-msg';
          errorP.setAttribute('role', 'alert');
          errorP.textContent = message;
          parent.appendChild(errorP);
        }
      }
    });

    const firstError = document.querySelector('.has-error');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEstimateClient);
} else {
  initEstimateClient();
}
