export default function FormError({ error }) {
  if (!error) return null;
  return <div className="alert alert-danger mb-2">{error}</div>;
}
