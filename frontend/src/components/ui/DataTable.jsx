import EmptyState from "./EmptyState.jsx";
import Skeleton from "./Skeleton.jsx";

export default function DataTable({
  columns = [],
  data = [],
  loading = false,
  rowKey = "id",
  emptyTitle = "Nothing here yet",
  emptyMessage = "No records match the current view.",
  emptyAction = null,
}) {
  if (loading) {
    return (
      <div className="table-wrap">
        <div className="card-body stack">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} height={18} />
          ))}
        </div>
      </div>
    );
  }

  if (!data.length) {
    return <EmptyState title={emptyTitle} message={emptyMessage} action={emptyAction} />;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row[rowKey] ?? index}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
