import { Flex, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex direction="column" gap={6}>
      <Switch label="Disabled SMS notifications" value="sms-off" />
      <Switch label="Enabled SMS notifications" value="sms-on" defaultChecked />
    </Flex>
  );
}

export default App;
