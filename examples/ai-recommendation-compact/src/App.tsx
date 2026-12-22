import { AiRecommendationCompact } from "@servicetitan/anvil2/beta";

function App() {
  return (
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
  );
}

export default App;
