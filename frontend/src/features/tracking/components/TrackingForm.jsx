import { useState } from "react";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function TrackingForm({ onSubmit, loading, error, defaultValue = "" }) {
  const [reference, setReference] = useState(defaultValue);

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = reference.trim();
    if (!value) return;
    onSubmit?.(value);
  };

  return (
    <form onSubmit={handleSubmit} className="tracking-form" noValidate>
      <div className="grow">
        <Input
          label="Tracking reference"
          placeholder="e.g. DF-LX2K9-A1B or Glovo/Jumia ref"
          value={reference}
          onChange={(event) => setReference(event.target.value)}
          error={error}
          autoComplete="off"
        />
      </div>
      <Button type="submit" disabled={loading || !reference.trim()} size="md">
        {loading ? "Tracking..." : "Track order"}
      </Button>
    </form>
  );
}
