import { Flex, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex direction="column" gap={6}>
      <Switch label="Auto-save" value="auto-save" />
      <Switch label="Show notifications" value="notifications" />
      <Switch label="Send reminders" value="reminders" />
    </Flex>
  );
}

export default App;
