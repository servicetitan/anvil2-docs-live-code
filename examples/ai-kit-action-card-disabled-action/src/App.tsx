import { ActionCard, Text } from "@servicetitan/anvil2-ai-kit";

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
      {/* Enabled primary action */}
      <ActionCard
        status="action-needed"
        title="Confirm the replacement part"
        content={
          <Text
            variant="body"
            size="compact"
            text="Part #CP-410 is in stock at the Northgate warehouse."
          />
        }
        actions={[
          { label: "Confirm", variant: "primary", onPress: noop },
          { label: "Choose another", variant: "secondary", onPress: noop },
        ]}
      />

      {/* Disabled primary action while secondary remains available */}
      <ActionCard
        status="action-needed"
        title="Confirm the replacement part"
        content={
          <Text
            variant="body"
            size="compact"
            text="Select a warehouse with available stock before confirming."
          />
        }
        actions={[
          {
            label: "Confirm",
            variant: "primary",
            isDisabled: true,
            onPress: noop,
          },
          { label: "Choose another", variant: "secondary", onPress: noop },
        ]}
      />
    </div>
  );
}

export default App;
