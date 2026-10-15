const ACCESS_KEY = "access";
const REFRESH_KEY = "refresh";

export function saveToken(token) {
  localStorage.setItem(ACCESS_KEY, token.access);
  localStorage.setItem(REFRESH_KEY, token.refresh);
}

export function getToken() {
  return {
    access: localStorage.getItem(ACCESS_KEY),
    refresh: localStorage.getItem(REFRESH_KEY),
  };
}

export function deleteToken() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}