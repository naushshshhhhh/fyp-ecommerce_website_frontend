// Temporary frontend accounts. Never use these as real authentication.
const initialUsers = [
  { id: 1, name: 'Admin', email: 'admin@littlehd.com', role: 'admin' },
  { id: 2, name: 'Customer', email: 'customer@littlehd.com', role: 'customer' }
];

export function getDemoUsers() {
  try {
    return JSON.parse(sessionStorage.getItem('demoUsers')) || initialUsers;
  } catch {
    return initialUsers;
  }
}

export function saveDemoUsers(users) {
  sessionStorage.setItem('demoUsers', JSON.stringify(users));
}
