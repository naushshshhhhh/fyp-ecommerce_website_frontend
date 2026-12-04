const API = process.env.REACT_APP_API_URL;

export function getToken() {
  return sessionStorage.getItem('token');
}

export async function apiRequest(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;

  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

// keeps the same sessionStorage keys your app already reads, plus the token
export function saveSession({ token, user }) {
  sessionStorage.setItem('token', token);
  sessionStorage.setItem('role', user.role);
  sessionStorage.setItem('email', user.email);
  sessionStorage.setItem('name', user.name);
}

export function clearSession() {
  ['token', 'role', 'email', 'name'].forEach((k) => sessionStorage.removeItem(k));
}