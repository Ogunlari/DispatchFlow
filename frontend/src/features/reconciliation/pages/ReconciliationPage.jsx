import { useEffect, useState } from "react";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import ReconciliationSummary from "../components/ReconciliationSummary.jsx";
import ReconciliationForm from "../components/ReconciliationForm.jsx";
import ReconciliationTable from "../components/ReconciliationTable.jsx";
import { reconciliationApi } from "../reconciliationApi.js";
import { ordersApi } from "../../orders/ordersApi.js";
import { getErrorMessage } from "../../../lib/axios.js";

export default function ReconciliationPage() {
  const [summary, setSummary] = useState(null);
  const [reconciliations, setReconciliations] = useState([]);
  const [deliveredOrders, setDeliveredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const [summaryData, list, ordersData] = await Promise.all([
        reconciliationApi.summary(),
        reconciliationApi.list(),
        ordersApi.list({ status: "DELIVERED", limit: 100 }),
      ]);
      setSummary(summaryData);
      setReconciliations(list);
      setDeliveredOrders(ordersData.items);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (payload) => {
    try {
      setSaving(true);
      setError("");
      setNotice("");
      await reconciliationApi.save(payload);
      setNotice("Reconciliation saved.");
      await load();
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Cash reconciliation"
        subtitle="Match cash collected by riders against what was remitted."
      />

      <ReconciliationSummary summary={summary} />

      {notice && <div className="alert alert-info mb-3">{notice}</div>}
      <FormError error={error} />

      <Card title="Settle a delivery" className="mb-3">
        <ReconciliationForm
          orders={deliveredOrders}
          onSubmit={handleSave}
          loading={saving}
          error={error}
        />
      </Card>

      <Card title="Reconciliation history" flush>
        <ReconciliationTable reconciliations={reconciliations} loading={loading} />
      </Card>
    </>
  );
}
