import Button from "../components/Button";
import TextField from "../components/TextField";

export default function Home() {
  return (
    <div>
      <h2>Home Page</h2>

      <TextField placeholder="Enter your name" />

      <Button label="Submit" onClick={() => alert("Submitted")} />
    </div>
  );
}
