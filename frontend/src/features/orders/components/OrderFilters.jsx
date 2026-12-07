import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";
import Button from "../../../components/ui/Button.jsx";
import { ORDER_STATUS_OPTIONS } from "../../../lib/constants.js";

export default function OrderFilters({ values, onChange }) {
  return (
    <div className="filter-bar">
      <div className="grow" style={{ minWidth: 220 }}>
        <Input
          label="Search"
          placeholder="Reference, customer, phone or address"
          value={values.search}
          onChange={(event) => onChange({ search: event.target.value, page: 1 })}
        />
      </div>
      <Select
        label="Status"
        value={values.status}
        onChange={(event) => onChange({ status: event.target.value, page: 1 })}
        options={ORDER_STATUS_OPTIONS}
        placeholder="All statuses"
      />
      {(values.search || values.status) && (
        <Button variant="ghost" onClick={() => onChange({ search: "", status: "", page: 1 })}>
          Clear
        </Button>
      )}
    </div>
  );
}
