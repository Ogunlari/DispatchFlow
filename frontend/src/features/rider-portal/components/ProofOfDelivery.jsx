import { useEffect, useState } from "react";
import Modal from "../../../components/ui/Modal.jsx";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function ProofOfDelivery({ open, onClose, onSubmit, loading, order }) {
  const [recipient, setRecipient] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (open) {
      setRecipient(order?.customerName || "");
      setNote("");
    }
  }, [open, order]);

  const handleConfirm = () => {
    onSubmit?.({
      recipient: recipient.trim(),
      note: note.trim(),
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Proof of delivery"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={loading || !recipient.trim()}>
            {loading ? "Saving..." : "Confirm delivered"}
          </Button>
        </>
      }
    >
      <div className="stack">
        <p className="muted">
          Confirm that {order?.reference} was handed over successfully.
        </p>
        <Input
          label="Received by"
          value={recipient}
          onChange={(event) => setRecipient(event.target.value)}
          placeholder="Customer name"
        />
        <div>
          <label className="form-label" htmlFor="pod-note">
            Delivery note
          </label>
          <textarea
            id="pod-note"
            className="textarea"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Landmark, time, condition of package..."
          />
        </div>
      </div>
    </Modal>
  );
}
