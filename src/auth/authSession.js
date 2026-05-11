import config from '../config/config';

const AUTH_SESSION_KEY = config.sessionStorageKey;

export function readAuthenticatedUser() {
  try {
    const storedValue = sessionStorage.getItem(AUTH_SESSION_KEY);
    return storedValue ? JSON.parse(storedValue) : null;
  } catch {
    return null;
  }
}

export function setAuthenticatedUser(user) {
  sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
}

export function clearAuthenticatedUser() {
  sessionStorage.removeItem(AUTH_SESSION_KEY);
}