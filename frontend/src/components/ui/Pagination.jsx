export default function Pagination({ page = 1, totalPages = 1, total, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + 4);
  for (let i = start; i <= end; i += 1) pages.push(i);

  return (
    <div className="pagination">
      <span className="pagination-info">
        Page {page} of {totalPages}
        {typeof total === "number" ? ` · ${total} records` : ""}
      </span>
      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-btn"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
        >
          Prev
        </button>
        {pages.map((item) => (
          <button
            key={item}
            type="button"
            className={`pagination-btn ${item === page ? "active" : ""}`}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        ))}
        <button
          type="button"
          className="pagination-btn"
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
