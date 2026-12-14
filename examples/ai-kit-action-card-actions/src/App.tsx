import { ActionCard } from "@servicetitan/anvil2-ai-kit";

const noop = () => {};

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        width: 480,
      }}
    >
      {/* Secondary only */}
      <ActionCard
        title="Review the updated dispatch schedule"
        actions={[
          { label: "Review plan", variant: "secondary", onPress: noop },
        ]}
      />

      {/* Primary and secondary */}
      <ActionCard
        title="Reschedule three jobs to Thursday"
        actions={[
          { label: "Approve", variant: "primary", onPress: noop },
          { label: "Edit plan", variant: "secondary", onPress: noop },
        ]}
      />

      {/* Primary, secondary, and ghost */}
      <ActionCard
        title="Reschedule three jobs to Thursday"
        actions={[
          { label: "Approve", variant: "primary", onPress: noop },
          { label: "Edit plan", variant: "secondary", onPress: noop },
          { label: "Not now", variant: "ghost", onPress: noop },
        ]}
      />

      {/* Secondary and two ghosts */}
      <ActionCard
        title="Review the technicians on standby"
        actions={[
          { label: "Review list", variant: "secondary", onPress: noop },
          { label: "Skip", variant: "ghost", onPress: noop },
          { label: "Not now", variant: "ghost", onPress: noop },
        ]}
      />
    </div>
  );
}

export default App;
