import { ActionCard, Link } from "@servicetitan/anvil2-ai-kit";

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
      {/* Plain text description */}
      <ActionCard
        status="plan-for-approval"
        title="Reschedule three jobs to Thursday"
        description="Atlas found open slots for every affected technician."
        actions={[
          { label: "Approve", variant: "primary", onPress: noop },
          { label: "Edit plan", variant: "secondary", onPress: noop },
        ]}
      />

      {/* Description with an inline link */}
      <ActionCard
        status="action-needed"
        title="Confirm the replacement part"
        description={
          <>
            The supplier updated the part number.{" "}
            <Link text="View the order" href="https://example.com/orders/1" />
          </>
        }
        actions={[
          { label: "Confirm", variant: "primary", onPress: noop },
          { label: "Choose another", variant: "secondary", onPress: noop },
        ]}
      />
    </div>
  );
}

export default App;
