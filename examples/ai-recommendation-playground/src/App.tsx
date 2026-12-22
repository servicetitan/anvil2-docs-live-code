import { AiRecommendation } from "@servicetitan/anvil2/beta";

function App() {
  return (
    <AiRecommendation
      title="3 jobs may run late today"
      chips={["Dispatch", "Today"]}
      actions={[
        { label: "Reassign", appearance: "primary", onClick: () => {} },
        { label: "Not now", appearance: "secondary", onClick: () => {} },
      ]}
      onClose={() => {}}
    >
      Traffic and job durations put three technicians behind schedule.
    </AiRecommendation>
  );
}

export default App;
