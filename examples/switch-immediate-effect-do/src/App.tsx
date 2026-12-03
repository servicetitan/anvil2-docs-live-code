import { Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Switch
      label="Enable SMS notifications"
      value="sms-notifications"
      defaultChecked
    />
  );
}

export default App;
