import { ActionCard, Markdown } from "@servicetitan/anvil2-ai-kit";

const scheduleTable = `| Job | Technician | Proposed |
| --- | --- | --- |
| #48213 HVAC tune-up | M. Alvarez | Thu 9:00 AM |
| #48227 Water heater install | J. Chen | Thu 1:30 PM |`;

const noop = () => {};

function App() {
  return (
    <div style={{ width: 530 }}>
      <ActionCard
        state="preaction"
        status="plan-for-approval"
        title="Reschedule two jobs to Thursday"
        description="Atlas found open slots for both technicians."
        content={<Markdown source={scheduleTable} />}
        actions={[
          { label: "Approve", variant: "primary", onPress: noop },
          { label: "Edit plan", variant: "secondary", onPress: noop },
          { label: "Not now", variant: "ghost", onPress: noop },
        ]}
      />
    </div>
  );
}

export default App;
