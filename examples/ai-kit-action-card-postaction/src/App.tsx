import { ActionCard, Markdown, Text } from "@servicetitan/anvil2-ai-kit";

const scheduleTable = `| Job | Technician | Proposed |
| --- | --- | --- |
| #48213 HVAC tune-up | M. Alvarez | Thu 9:00 AM |
| #48227 Water heater install | J. Chen | Thu 1:30 PM |`;

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        width: 530,
      }}
    >
      {/* Collapsed with body (default) */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <Text variant="eyebrow" text="Collapsed with body (default)" />
        <ActionCard
          state="postaction"
          status="approved"
          title="Reschedule two jobs to Thursday"
          content={<Markdown source={scheduleTable} />}
        />
      </div>

      {/* Starts expanded when defaultExpanded is set */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <Text variant="eyebrow" text="Expanded with body" />
        <ActionCard
          state="postaction"
          status="approved"
          title="Reschedule two jobs to Thursday"
          content={<Markdown source={scheduleTable} />}
          defaultExpanded
        />
      </div>

      {/* No body — single-line record without an expand control */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <Text variant="eyebrow" text="Without body" />
        <ActionCard
          state="postaction"
          status="rejected"
          title="Send the overdue invoice reminder"
        />
      </div>
    </div>
  );
}

export default App;
