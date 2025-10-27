const SESSION_KEY = 'ticketapp_session';

export function isAuthenticated() {
  const token = localStorage.getItem(SESSION_KEY);
  // Simple presence check; token could be a JSON with expiry in extended versions
  return !!token;
}

export function loginMock(email, password) {
  // Simple mock: accept example credentials or any email/password length > 6
  if ((email === 'test@example.com' && password === 'Password123!') || password.length >= 6) {
    const token = JSON.stringify({ email, createdAt: Date.now() });
    localStorage.setItem(SESSION_KEY, token);
    return { success: true };
  }
  return { success: false, message: 'Invalid credentials' };
}

export function signupMock(payload) {
  // Accept and auto-login
  const token = JSON.stringify({ email: payload.email, createdAt: Date.now() });
  localStorage.setItem(SESSION_KEY, token);
  return { success: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}