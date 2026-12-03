import { Flex, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex direction="column" gap={6}>
      <Switch label="Enable SMS notifications" value="sms-notifications" />
      <Switch label="Activate campaign" value="campaign" defaultChecked />
    </Flex>
  );
}

export default App;
