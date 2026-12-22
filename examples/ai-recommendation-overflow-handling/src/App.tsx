import { Flex } from "@servicetitan/anvil2";
import {
  AiRecommendation,
  AiRecommendationCompact,
} from "@servicetitan/anvil2/beta";

function App() {
  return (
    <Flex direction="column" gap="4" style={{ maxWidth: "20rem" }}>
      <AiRecommendation
        title="3 commercial HVAC jobs may run late today"
        chips={[
          { label: "Critical", color: "#ffece9" },
          "Dispatch",
          "Commercial HVAC",
          "Today",
        ]}
        actions={[
          { label: "Reassign jobs", appearance: "primary", onClick: () => {} },
          {
            label: "Send delay notices",
            appearance: "secondary",
            onClick: () => {},
          },
          { label: "Not now", appearance: "ghost", onClick: () => {} },
        ]}
        onClose={() => {}}
      >
        Traffic and job durations put three technicians behind schedule.
      </AiRecommendation>
      <AiRecommendationCompact
        title="Follow-ups"
        description="You have 5 open estimates awaiting responses."
        action={{
          label: "Review estimates",
          appearance: "primary",
          onClick: () => {},
        }}
        onClose={() => {}}
      />
    </Flex>
  );
}

export default App;
