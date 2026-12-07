import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import OrderForm from "../components/OrderForm.jsx";
import { useAppDispatch, useAppSelector } from "../../../app/hooks.js";
import { createOrder } from "../ordersSlice.js";

export default function CreateOrderPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { actionStatus, error } = useAppSelector((state) => state.orders);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    const result = await dispatch(createOrder(values));
    setSubmitting(false);
    if (createOrder.fulfilled.match(result)) {
      navigate(`/orders/${result.payload.id}`);
    }
  };

  return (
    <>
      <PageHeader
        title="Create order"
        subtitle="Capture a new delivery request."
        actions={
          <Link to="/orders" className="btn btn-secondary btn-md">
            Back to orders
          </Link>
        }
      />
      <Card>
        <OrderForm
          onSubmit={handleSubmit}
          loading={submitting || actionStatus === "loading"}
          error={error}
          submitLabel="Create order"
          onCancel={() => navigate("/orders")}
        />
      </Card>
    </>
  );
}
