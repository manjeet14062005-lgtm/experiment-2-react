export default function Select({ options, onChange }) {
  return (
    <select onChange={onChange} style={{ padding: "8px", margin: "5px" }}>
      {options.map((opt, index) => (
        <option key={index}>{opt}</option>
      ))}
    </select>
  );
}
