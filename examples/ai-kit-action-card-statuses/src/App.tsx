import { ActionCard, type ActionCardStatus } from "@servicetitan/anvil2-ai-kit";

const statuses: readonly ActionCardStatus[] = [
  "action-needed",
  "plan-for-approval",
  "in-progress",
  "approved",
  "rejected",
  "stopped",
];

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        width: 480,
      }}
    >
      {statuses.map((status) => (
        <ActionCard
          key={status}
          status={status}
          title="Reschedule three jobs to Thursday"
        />
      ))}

      {/* No status chip */}
      <ActionCard title="Reschedule three jobs to Thursday" />
    </div>
  );
}

export default App;
