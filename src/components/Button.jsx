export default function Button({ label, onClick }) {
  return (
    <button onClick={onClick} style={{ padding: "10px", margin: "5px" }}>
      {label}
    </button>
  );
}
