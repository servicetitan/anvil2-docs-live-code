import { Flex } from "@servicetitan/anvil2";
import { AiRecommendation } from "@servicetitan/anvil2/beta";

function App() {
  return (
    <Flex direction="column" gap="4">
      <AiRecommendation
        source="ai"
        title="3 jobs may run late today"
        onClose={() => {}}
      >
        Traffic and job durations put three technicians behind schedule.
      </AiRecommendation>
      <AiRecommendation
        source="atlas"
        title="Coaching opportunity"
        onClose={() => {}}
      >
        Three agents missed the booking script this week.
      </AiRecommendation>
    </Flex>
  );
}

export default App;
