import { Flex, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex direction="column" gap={6}>
      <Switch label="Enable" value="enable" />
      <Switch label="On" value="on" />
      <Switch label="Activate" value="activate" />
    </Flex>
  );
}

export default App;
