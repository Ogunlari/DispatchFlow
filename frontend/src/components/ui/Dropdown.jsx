import { useEffect, useRef, useState } from "react";

export default function Dropdown({ trigger, items = [], align = "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div className="dropdown" ref={ref}>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOpen((value) => !value)}>
        {trigger}
      </button>
      {open && (
        <div className="dropdown-menu" style={align === "left" ? { left: 0, right: "auto" } : undefined}>
          {items.map((item, index) => (
            <button
              key={item.label ?? index}
              type="button"
              className={`dropdown-item ${item.danger ? "danger" : ""}`.trim()}
              onClick={() => {
                setOpen(false);
                item.onClick?.();
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
