import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Pagination from "../../../components/ui/Pagination.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import OrderFilters from "../components/OrderFilters.jsx";
import OrderTable from "../components/OrderTable.jsx";
import { useAppDispatch, useAppSelector } from "../../../app/hooks.js";
import { deleteOrder, fetchOrders } from "../ordersSlice.js";
import { useDebounce } from "../../../hooks/useDebounce.js";

export default function OrdersPage() {
  const dispatch = useAppDispatch();
  const { items, meta, status, error, actionStatus } = useAppSelector((state) => state.orders);
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    status: searchParams.get("status") || "",
    page: 1,
  });
  const debouncedSearch = useDebounce(filters.search, 400);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(
      fetchOrders({
        search: debouncedSearch,
        status: filters.status,
        page: filters.page,
        limit: 10,
      })
    );
  }, [dispatch, debouncedSearch, filters.status, filters.page]);

  const handleFilterChange = (patch) => setFilters((prev) => ({ ...prev, ...patch }));

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const result = await dispatch(deleteOrder(deleteTarget.id));
    if (deleteOrder.fulfilled.match(result)) {
      setDeleteTarget(null);
      dispatch(
        fetchOrders({
          search: debouncedSearch,
          status: filters.status,
          page: filters.page,
          limit: 10,
        })
      );
    }
  };

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle="Create, track and manage every delivery."
        actions={
          <Link to="/orders/new" className="btn btn-primary btn-md">
            New order
          </Link>
        }
      />

      <FormError error={error} />

      <Card flush>
        <div className="card-body" style={{ paddingBottom: 0 }}>
          <OrderFilters values={filters} onChange={handleFilterChange} />
        </div>
        <OrderTable orders={items} loading={status === "loading"} onDelete={setDeleteTarget} />
        <Pagination
          page={meta.page}
          totalPages={meta.totalPages}
          total={meta.total}
          onChange={(page) => setFilters((prev) => ({ ...prev, page }))}
        />
      </Card>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete order"
        message={
          deleteTarget
            ? `Delete order ${deleteTarget.reference}? This cannot be undone.`
            : ""
        }
        confirmLabel="Delete order"
        danger
        loading={actionStatus === "loading"}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
