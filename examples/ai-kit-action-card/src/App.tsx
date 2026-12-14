import { useState } from "react";
import {
  ActionCard,
  Markdown,
  type ActionCardState,
  type ActionCardStatus,
} from "@servicetitan/anvil2-ai-kit";

const scheduleTable = `| Job | Technician | Current | Proposed |
| --- | --- | --- | --- |
| #48213 HVAC tune-up | M. Alvarez | Tue 9:00 AM | Thu 9:00 AM |
| #48227 Water heater install | J. Chen | Tue 1:00 PM | Thu 1:30 PM |
| #48240 Drain inspection | M. Alvarez | Wed 8:00 AM | Thu 3:00 PM |`;

function App() {
  const [state, setState] = useState<ActionCardState>("preaction");
  const [status, setStatus] = useState<ActionCardStatus>("plan-for-approval");

  return (
    <div style={{ width: 600 }}>
      <ActionCard
        state={state}
        status={status}
        title="Reschedule three jobs to Thursday"
        description="Atlas found open slots for every affected technician."
        content={<Markdown source={scheduleTable} />}
        actions={[
          {
            label: "Approve",
            variant: "primary",
            onPress: () => {
              setStatus("approved");
              setState("postaction");
            },
          },
          {
            label: "Edit plan",
            variant: "secondary",
            onPress: () => {},
          },
          {
            label: "Not now",
            variant: "ghost",
            onPress: () => {
              setStatus("stopped");
              setState("postaction");
            },
          },
        ]}
      />
    </div>
  );
}

export default App;
