export default function TextField({ placeholder, onChange }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      onChange={onChange}
      style={{ padding: "8px", margin: "5px" }}
    />
  );
}
