const ENQUIRY_EMAIL = 'mail.nelsondcruz@gmail.com';
const ENQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${ENQUIRY_EMAIL}`;

export function validateEnquiry({ name = '', email = '', interest = '', message = '' }) {
  if (!String(name).trim()) return 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) return 'Please enter a valid email address.';
  if (!String(interest).trim()) return 'Please select a programme.';
  if (!String(message).trim()) return 'Please enter your message.';
  return null;
}

// FormSubmit's /ajax/ endpoint answers with JSON. It can return HTTP 200 even
// when it refuses a submission, so the success flag must be checked explicitly.
export async function sendEnquiry(values, { fetchImpl = fetch, now = new Date() } = {}) {
  const validationError = validateEnquiry(values);
  if (validationError) throw new Error(validationError);

  const clean = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, String(value ?? '').trim()]),
  );

  const response = await fetchImpl(ENQUIRY_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: clean.name,
      email: clean.email,
      organization: clean.organization,
      interest: clean.interest,
      message: clean.message,
      submitted_at: now.toISOString(),
      _subject: `New Website Enquiry | ${clean.interest} | ${clean.name}`,
      _replyto: clean.email,
      _honey: '',
    }),
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || String(payload?.success) !== 'true') {
    throw new Error(payload?.message || 'The enquiry could not be sent. Please try again.');
  }

  return payload;
}
