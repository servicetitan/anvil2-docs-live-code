import { Flex, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex direction="column" gap={6}>
      <Switch label="Enable SMS notifications" value="sms-off" />
      <Switch label="Enable SMS notifications" value="sms-on" defaultChecked />
    </Flex>
  );
}

export default App;
