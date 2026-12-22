import { AiRecommendation } from "@servicetitan/anvil2/beta";

function App() {
  return (
    <AiRecommendation
      title="3 jobs may run late today"
      chips={[{ label: "Critical", color: "#ffece9" }, "Dispatch", "Today"]}
      onClose={() => {}}
    >
      Traffic and job durations put three technicians behind schedule.
    </AiRecommendation>
  );
}

export default App;
