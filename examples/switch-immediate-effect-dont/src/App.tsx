import { Button, Flex, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex direction="column" alignItems="flex-start" gap={6}>
      <Switch
        label="Enable SMS notifications"
        value="sms-notifications"
        defaultChecked
      />
      <Button appearance="primary">Save</Button>
    </Flex>
  );
}

export default App;
