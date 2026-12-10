import { Chip, Flex } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex gap={2} wrap="wrap">
      <Chip label="Draft" color="default" />
      <Chip label="Complete" color="success" />
      <Chip label="Noted" color="info" />
      <Chip label="Active" color="in-progress" />
      <Chip label="Failed" color="danger" />
      <Chip label="Review" color="warning" />
      <Chip label="Invoice" color="table-entity" />
      <Chip label="Brown" color="brown" />
      <Chip label="Lime" color="lime" />
      <Chip label="Magenta" color="magenta" />
      <Chip label="Mauve" color="mauve" />
      <Chip label="Orange" color="orange" />
      <Chip label="Purple" color="purple" />
    </Flex>
  );
}

export default App;
