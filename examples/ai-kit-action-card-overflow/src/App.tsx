import { ActionCard, Markdown } from "@servicetitan/anvil2-ai-kit";

const scheduleTable = `| Job | Technician | Current | Proposed |
| --- | --- | --- | --- |
| #48213 HVAC tune-up | M. Alvarez | Tue 9:00 AM | Thu 9:00 AM |
| #48227 Water heater install | J. Chen | Tue 1:00 PM | Thu 1:30 PM |`;

const noop = () => {};

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Wide container — heading caps at 560px while body and footer span full width */}
      <div style={{ width: 720 }}>
        <ActionCard
          status="plan-for-approval"
          title="Reschedule every remaining maintenance visit for the Northgate commercial account to the first open slot after the holiday freeze"
          description="Atlas checked technician certifications, travel time between sites, parts availability at the Northgate warehouse, and the customer's blackout dates before proposing this plan."
          content={<Markdown source={scheduleTable} />}
          actions={[
            { label: "Approve", variant: "primary", onPress: noop },
            { label: "Edit plan", variant: "secondary", onPress: noop },
            { label: "Not now", variant: "ghost", onPress: noop },
          ]}
        />
      </div>

      {/* Narrow container — title and footer actions wrap cleanly */}
      <div style={{ width: 260 }}>
        <ActionCard
          status="action-needed"
          title="Reschedule three jobs to Thursday"
          description="Atlas found open slots for every affected technician."
          actions={[
            { label: "Approve", variant: "primary", onPress: noop },
            { label: "Edit plan", variant: "secondary", onPress: noop },
            { label: "Not now", variant: "ghost", onPress: noop },
          ]}
        />
      </div>
    </div>
  );
}

export default App;
