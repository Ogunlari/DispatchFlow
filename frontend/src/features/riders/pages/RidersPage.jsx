import { useEffect, useState } from "react";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Modal from "../../../components/ui/Modal.jsx";
import Input from "../../../components/ui/Input.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import RiderForm from "../components/RiderForm.jsx";
import RiderTable from "../components/RiderTable.jsx";
import { ridersApi } from "../ridersApi.js";
import { getErrorMessage } from "../../../lib/axios.js";
import { useAuth } from "../../auth/authHooks.js";

export default function RidersPage() {
  const { user } = useAuth();
  const [riders, setRiders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async (term = "") => {
    try {
      setLoading(true);
      setError("");
      const data = await ridersApi.list(term ? { search: term } : {});
      setRiders(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (event) => {
    const term = event.target.value;
    setSearch(term);
    load(term);
  };

  const handleCreate = async (values) => {
    try {
      setSaving(true);
      setError("");
      const rider = await ridersApi.create(values);
      setRiders((prev) => [rider, ...prev]);
      setCreateOpen(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (rider) => {
    try {
      const updated = await ridersApi.setAvailability(rider.id, !rider.isAvailable);
      setRiders((prev) => prev.map((item) => (item.id === rider.id ? updated : item)));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await ridersApi.remove(deleteTarget.id);
      setRiders((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Riders"
        subtitle="Manage your delivery fleet and availability."
        actions={
          <button type="button" className="btn btn-primary btn-md" onClick={() => setCreateOpen(true)}>
            Add rider
          </button>
        }
      />

      <FormError error={error} />

      <Card flush>
        <div className="card-body" style={{ paddingBottom: 0 }}>
          <div className="filter-bar">
            <div className="grow" style={{ minWidth: 240 }}>
              <Input
                label="Search riders"
                placeholder="Name, email or vehicle"
                value={search}
                onChange={handleSearch}
              />
            </div>
          </div>
        </div>
        <RiderTable
          riders={riders}
          loading={loading}
          onToggle={handleToggle}
          onDelete={setDeleteTarget}
          canDelete={user?.role === "ADMIN"}
        />
      </Card>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Add a rider" size="600px">
        <RiderForm
          onSubmit={handleCreate}
          loading={saving}
          error={error}
          onCancel={() => setCreateOpen(false)}
        />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete rider"
        message={
          deleteTarget
            ? `Delete ${deleteTarget.user?.name}? Their account and assignments will be removed.`
            : ""
        }
        confirmLabel="Delete rider"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
