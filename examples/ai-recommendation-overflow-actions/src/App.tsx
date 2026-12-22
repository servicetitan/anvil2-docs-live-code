import { AiRecommendation } from "@servicetitan/anvil2/beta";

function App() {
  return (
    <AiRecommendation
      title="3 jobs may run late today"
      overflowActions={[
        { label: "Share", onClick: () => {} },
        { label: "Flag as incorrect", onClick: () => {} },
      ]}
      onClose={() => {}}
    >
      Traffic and job durations put three technicians behind schedule.
    </AiRecommendation>
  );
}

export default App;
