export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isPhone = (value) => /^\+?[0-9\s-]{7,15}$/.test(value);

export const isRequired = (value) =>
  value !== null && value !== undefined && String(value).trim().length > 0;
