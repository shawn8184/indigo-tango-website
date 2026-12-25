const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && navigation?.classList.contains('open')) {
    navigation.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.focus();
  }
});

const INTAKE_ENDPOINT = window.INDIGO_INTAKE_ENDPOINT || 'https://formsubmit.co/ajax/support@indigotango.us';

function collectEnquiry(form) {
  const controls = [...form.elements].filter(el => el.name && !el.disabled && !['submit', 'button'].includes(el.type));
  const supplied = controls.filter(el => !['checkbox', 'radio'].includes(el.type) || el.checked);
  const fields = {};
  const lines = ['Website enquiry: ' + document.title, 'Page: ' + location.pathname, ''];
  for (const el of supplied) {
    if (el.name === '_gotcha') continue;
    const label = [...(el.labels || [])].map(label => label.textContent.trim()).join(' ').replace(/\s+/g, ' ') || el.name;
    let value;
    if (el.tagName === 'SELECT') value = el.selectedOptions[0]?.textContent.trim() || el.value.trim();
    else value = el.value.trim();
    if (!value) continue;
    if (fields[el.name]) fields[el.name] = [].concat(fields[el.name], value).join(', ');
    else fields[el.name] = value;
    lines.push(label + ': ' + value);
  }
  const email = fields.email || fields.Email || '';
  return { fields, email, message: lines.join('\n') };
}

document.querySelectorAll('.preview-form').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const feedback = form.querySelector('.form-feedback');
    const button = form.querySelector('[type="submit"]');
    const honey = form.querySelector('[name="_gotcha"]');
    if (honey && honey.value) {
      feedback.textContent = 'Thanks. We received your enquiry.';
      feedback.classList.add('is-success');
      form.reset();
      return;
    }
    const { fields, email, message } = collectEnquiry(form);
    const payload = {
      _subject: 'Indigo Tango website enquiry — ' + (location.pathname || '/'),
      _template: 'table',
      _captcha: 'false',
      _replyto: email,
      source_page: location.href,
      message,
      ...fields
    };
    const previous = button ? button.textContent : '';
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
    feedback.classList.remove('is-success', 'is-error');
    feedback.textContent = 'Sending your enquiry…';
    try {
      const response = await fetch(INTAKE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      let data = {};
      try { data = await response.json(); } catch {}
      const ok = response.ok && String(data.success ?? 'true').toLowerCase() !== 'false';
      if (!ok) throw new Error(data.message || 'Send failed');
      feedback.textContent = 'Thanks. Your enquiry is in. We will follow up at the email you provided.';
      feedback.classList.add('is-success');
      form.querySelectorAll('input, select, textarea, button[type="submit"]').forEach(el => {
        if (el === honey) return;
        el.disabled = true;
      });
      if (button) button.textContent = 'Sent';
    } catch (error) {
      feedback.classList.add('is-error');
      feedback.textContent = 'Could not send from this page yet. Email the same details to support@indigotango.us. Your answers are still here.';
      if (button) {
        button.disabled = false;
        button.textContent = previous;
      }
    }
    feedback.tabIndex = -1;
    feedback.focus();
  });
});

const currentPath = location.pathname.replace(/\/$/, '') || '/';
document.querySelectorAll('nav a').forEach(link => {
  if (new URL(link.href).pathname.replace(/\/$/, '') === (currentPath === '/' ? '' : currentPath)) link.setAttribute('aria-current', 'page');
});
