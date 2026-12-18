// New email for every test (e.g. qa483920@test.com), so each test has its own account
export const uniqueUser = (user) => ({
  ...user,
  email: `qa${Date.now().toString().slice(-6)}@test.com`,
});

// The API returns JSON as text, so it is parsed when needed
export const parseBody = (body) => (typeof body === 'string' ? JSON.parse(body) : body);

// Converts URL-encoded form data into readable text
export const decodeForm = (body) => decodeURIComponent(body.replace(/\+/g, ' '));
