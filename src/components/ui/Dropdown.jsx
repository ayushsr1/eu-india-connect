import { useState } from "react";

export default function Dropdown({ label, items = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="nav-link">
        {label}
        <span className="ml-1">▾</span>
      </button>

      {open && (
        <div className="dropdown-menu">
          {items.map((item, index) => (
            <a 
              key={index}
              href={item.href}
              className="dropdown-item"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}