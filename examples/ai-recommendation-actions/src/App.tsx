import { Flex } from "@servicetitan/anvil2";
import { AiRecommendation } from "@servicetitan/anvil2/beta";

function App() {
  return (
    <Flex direction="column" gap="4">
      <AiRecommendation
        title="3 jobs may run late today"
        actions={[
          { label: "Reassign", appearance: "primary", onClick: () => {} },
        ]}
        onClose={() => {}}
      >
        Traffic and job durations put three technicians behind schedule.
      </AiRecommendation>
      <AiRecommendation
        title="3 jobs may run late today"
        actions={[
          { label: "Reassign", appearance: "primary", onClick: () => {} },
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
      <AiRecommendation
        title="5 estimates awaiting response"
        actions={[
          { label: "Review", appearance: "secondary", onClick: () => {} },
          { label: "Not now", appearance: "ghost", onClick: () => {} },
        ]}
        onClose={() => {}}
      >
        Customers have not opened these estimates in more than three days.
      </AiRecommendation>
      <AiRecommendation
        title="Maintenance renewals due"
        actions={[
          { label: "Review", appearance: "secondary", onClick: () => {} },
          { label: "Snooze", appearance: "ghost", onClick: () => {} },
          { label: "Not now", appearance: "ghost", onClick: () => {} },
        ]}
        onClose={() => {}}
      >
        Twelve annual memberships expire before the end of the month.
      </AiRecommendation>
    </Flex>
  );
}

export default App;
