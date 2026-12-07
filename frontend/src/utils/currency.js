export const formatCurrency = (value, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(Number(value) || 0);

export const parseCurrency = (value) => Number(String(value).replace(/[^0-9.-]+/g, "")) || 0;
