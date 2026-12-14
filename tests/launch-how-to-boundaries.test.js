/** @jest-environment jsdom */

const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(
  path.join(__dirname, '..', 'business', 'help', 'index.html'),
  'utf8',
);

function page() {
  return new DOMParser().parseFromString(html, 'text/html');
}

test('launch How To boundaries remain truthful and action-free', () => {
  const doc = page();
  const cost = doc.getElementById('cost-receipt-guide');
  const time = doc.getElementById('manager-time-review-guide');
  const assistant = doc.getElementById('assistant-review-preview-guide');

  expect(cost).not.toBeNull();
  expect(time).not.toBeNull();
  expect(assistant).not.toBeNull();

  expect(cost.textContent).toContain('Customer receipt upload');
  expect(cost.textContent).toContain('are not live');
  expect(time.textContent).toContain('does not expose a punch-approval panel');
  expect(time.textContent).toContain('Never approve your own punch');
  expect(assistant.textContent).toContain('does not expose this review screen');
  expect(assistant.textContent).toContain('nothing is sent or approved');

  expect(
    doc.querySelectorAll(
      '#cost-receipt-guide button, #cost-receipt-guide input, ' +
        '#cost-receipt-guide form, #assistant-review-preview-guide button, ' +
        '#assistant-review-preview-guide input, #assistant-review-preview-guide form',
    ),
  ).toHaveLength(0);
});

test('launch How To boundaries prohibit unsupported live claims and data entry', () => {
  const doc = page();
  const text = [
    doc.getElementById('cost-receipt-guide').textContent,
    doc.getElementById('manager-time-review-guide').textContent,
    doc.getElementById('assistant-review-preview-guide').textContent,
  ]
    .join(' ')
    .replace(/\s+/g, ' ');

  expect(text).toContain('Do not enter or upload real customer');
  expect(text).toContain('does not approve time');
  expect(text).toContain('Do not use a preview to send email');
  expect(text).toContain('Do not copy data into another tenant');
  expect(text).not.toMatch(
    /subscription is live|payment is collected|email is delivered|provider is verified|production[- ]ready/i,
  );
});


test('runtime readiness guide separates public previews from protected use', () => {
  const doc = page();
  const guide = doc.getElementById('runtime-readiness-guide');

  expect(guide).not.toBeNull();
  expect(guide.textContent).toContain(
    'public GCS website',
  );
  expect(guide.textContent).toContain(
    'not a protected tenant workspace',
  );
  expect(guide.textContent).toContain(
    'signed provider event has activated the matching tenant entitlement',
  );
  expect(guide.textContent).toContain(
    'Public marketing and deploy-preview availability are not production-runtime evidence',
  );
  expect(guide.textContent).toContain(
    'Coastal pilot acceptance are not verified live',
  );
  expect(
    guide.querySelectorAll('button, input, form, textarea, select'),
  ).toHaveLength(0);
});
