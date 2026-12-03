import { FieldLabel, Flex, Switch, Text } from "@servicetitan/anvil2";
import { useId } from "react";

function App() {
  const switchId = useId();
  const labelId = useId();
  const descriptionId = useId();

  return (
    <Flex alignItems="flex-start" gap={2}>
      <Switch
        id={switchId}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        value="project-labels"
      />
      <Flex direction="column" gap={1}>
        <FieldLabel
          id={labelId}
          htmlFor={switchId}
          moreInfo="Project labels help techs categorize and filter job records."
        >
          Project labels
        </FieldLabel>
        <Text id={descriptionId} variant="body" size="small" subdued>
          This allows techs to view, apply and edit project labels given to job
          records
        </Text>
      </Flex>
    </Flex>
  );
}

export default App;
