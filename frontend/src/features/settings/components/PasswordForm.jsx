import { useState } from "react";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";
import FormError from "../../../components/shared/FormError.jsx";

export default function PasswordForm({ onSubmit, loading, error }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [localError, setLocalError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError("");
    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirm) {
      setLocalError("Passwords do not match");
      return;
    }
    const saved = await onSubmit?.(password);
    if (saved) {
      setPassword("");
      setConfirm("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="stack" noValidate>
      <FormError error={localError || error} />
      <Input
        label="New password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        autoComplete="new-password"
        required
      />
      <Input
        label="Confirm password"
        type="password"
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
        autoComplete="new-password"
        required
      />
      <div className="form-actions">
        <Button type="submit" disabled={loading || !password || !confirm}>
          {loading ? "Updating..." : "Update password"}
        </Button>
      </div>
    </form>
  );
}
