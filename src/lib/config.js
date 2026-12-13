// Address of the registration app (Mission 4), read from .env.
// Only variables that start with VITE_ reach the browser.
// If it isn't set, the register buttons scroll to the FAQ instead of a broken link.
export const REGISTER_URL = import.meta.env.VITE_REGISTER_URL || null;
