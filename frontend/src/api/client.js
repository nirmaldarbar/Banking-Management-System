const BASE = import.meta.env.VITE_API_BASE_URL || '/api';
const TOKEN_KEY = 'bank.token';

export const tokenStore = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
};

let unauthorizedHandler = () => {};
/** AuthContext registers a function here that runs when the server says "session expired". */
export function setUnauthorizedHandler(fn) {
  unauthorizedHandler = fn;
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = tokenStore.get();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Cannot reach the server. Please make sure the backend is running.', 0);
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && auth) unauthorizedHandler();
    throw new ApiError(data?.message || 'Something went wrong. Please try again.', response.status);
  }
  return data;
}

export const api = {
  // sign up (3 pages)
  formNumber: () => request('/signup/form-number', { auth: false }),
  savePersonal: (data) => request('/signup/personal', { method: 'POST', body: data, auth: false }),
  saveAdditional: (data) => request('/signup/additional', { method: 'POST', body: data, auth: false }),
  createAccount: (data) => request('/signup/account', { method: 'POST', body: data, auth: false }),

  // auth
  login: (cardNumber, pin) => request('/auth/login', { method: 'POST', body: { cardNumber, pin }, auth: false }),
  logout: () => request('/auth/logout', { method: 'POST' }),

  // ATM
  balance: () => request('/account/balance'),
  deposit: (amount) => request('/account/deposit', { method: 'POST', body: { amount } }),
  withdraw: (amount) => request('/account/withdraw', { method: 'POST', body: { amount } }),
  changePin: (newPin, confirmPin) => request('/account/change-pin', { method: 'POST', body: { newPin, confirmPin } }),
  miniStatement: () => request('/account/mini-statement'),
};
