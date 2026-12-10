import { Chip, Flex } from "@servicetitan/anvil2";

function App() {
  return (
    <Flex gap={2}>
      <Chip label="Inspected" color="success" />
      <Chip label="Complete" color="warning" />
      <Chip label="Shipped" color="danger" />
    </Flex>
  );
}

export default App;
