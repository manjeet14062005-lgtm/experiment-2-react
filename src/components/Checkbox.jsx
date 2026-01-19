export default function Checkbox({ label, onChange }) {
  return (
    <div style={{ margin: "5px" }}>
      <input type="checkbox" onChange={onChange} /> {label}
    </div>
  );
}
