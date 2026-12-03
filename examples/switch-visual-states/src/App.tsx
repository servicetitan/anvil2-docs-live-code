import { Flex, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex direction="column" gap={6}>
      <Switch label="Default" value="default" />
      <Switch label="Selected" value="selected" defaultChecked />
      <Switch label="Disabled" value="disabled" disabled />
      <Switch
        label="Disabled selected"
        value="disabled-selected"
        defaultChecked
        disabled
      />
    </Flex>
  );
}

export default App;
