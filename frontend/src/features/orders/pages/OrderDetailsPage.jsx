import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Select from "../../../components/ui/Select.jsx";
import Button from "../../../components/ui/Button.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import Loader from "../../../components/shared/Loader.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import OrderDetails from "../components/OrderDetails.jsx";
import OrderStatusBadge from "../components/OrderStatusBadge.jsx";
import { ordersApi } from "../ordersApi.js";
import { getErrorMessage } from "../../../lib/axios.js";
import { ORDER_STATUS_OPTIONS } from "../../../lib/constants.js";
import { useAppDispatch, useAppSelector } from "../../../app/hooks.js";
import { deleteOrder, updateOrder } from "../ordersSlice.js";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { actionStatus, error: actionError } = useAppSelector((state) => state.orders);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const loadOrder = async () => {
    try {
      setLoading(true);
      const data = await ordersApi.get(id);
      setOrder(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleStatusChange = async (event) => {
    const status = event.target.value;
    const result = await dispatch(updateOrder({ id, data: { status } }));
    if (updateOrder.fulfilled.match(result)) {
      setOrder(result.payload);
    }
  };

  const handleDelete = async () => {
    const result = await dispatch(deleteOrder(id));
    if (deleteOrder.fulfilled.match(result)) {
      navigate("/orders", { replace: true });
    }
  };

  if (loading) return <Loader label="Loading order..." />;
  if (error) return <FormError error={error} />;
  if (!order) return null;

  return (
    <>
      <PageHeader
        title={order.reference}
        subtitle={`Created ${new Date(order.createdAt).toLocaleString()}`}
        actions={
          <>
            <Link to="/orders" className="btn btn-secondary btn-md">
              Back to orders
            </Link>
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>
              Delete
            </Button>
          </>
        }
      />

      <Card className="mb-3">
        <div className="row-between">
          <div className="row">
            <span className="detail-label">Current status</span>
            <OrderStatusBadge status={order.status} />
          </div>
          <div style={{ minWidth: 220 }}>
            <Select
              label="Update status"
              value={order.status}
              onChange={handleStatusChange}
              options={ORDER_STATUS_OPTIONS}
              disabled={actionStatus === "loading"}
            />
          </div>
        </div>
        {actionError && <FormError error={actionError} />}
      </Card>

      <OrderDetails order={order} />

      <ConfirmDialog
        open={confirmOpen}
        title="Delete order"
        message={`Delete order ${order.reference}? This cannot be undone.`}
        confirmLabel="Delete order"
        danger
        loading={actionStatus === "loading"}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
