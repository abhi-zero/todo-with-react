import "./CheckBox.css";
import { useRef, useEffect } from "react";

export default function CheckBox({ id, item, checked, onChange }) {
  
  const labelRef = useRef(null);

  useEffect(() => {
    if (checked && labelRef.current) {
      labelRef.current.style.textDecorationLine = "line-through";
      labelRef.current.style.color = `var(--Label-checked-color)`;
    } else if (labelRef.current) {
      labelRef.current.style.textDecorationLine = "none";
    }
  }, [checked]);

  return (
    <label className="container" id={id} ref={labelRef}>
      {item}
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        disabled={checked}
      />
      <span className="checkmark"></span>
    </label>
  );
}
