export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-US", { dateStyle: "medium" }) : "—";

export const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })
    : "—";

export const isToday = (value) => {
  if (!value) return false;
  const date = new Date(value);
  const now = new Date();
  return date.toDateString() === now.toDateString();
};
