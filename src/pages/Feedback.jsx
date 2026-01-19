import Rating from "../components/Rating";
import Select from "../components/Select";
import Button from "../components/Button";

export default function Feedback() {
  return (
    <div>
      <h2>Feedback Page</h2>

      <Rating value={4} />

      <Select options={["Good", "Average", "Bad"]} />

      <Button label="Send Feedback" onClick={() => alert("Feedback Sent")} />
    </div>
  );
}
