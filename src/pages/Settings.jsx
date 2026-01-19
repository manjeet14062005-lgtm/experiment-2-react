import Checkbox from "../components/Checkbox";
import Button from "../components/Button";

export default function Settings() {
  return (
    <div>
      <h2>Settings Page</h2>

      <Checkbox label="Enable Notifications" />

      <Button label="Save Settings" onClick={() => alert("Settings Saved")} />
    </div>
  );
}
