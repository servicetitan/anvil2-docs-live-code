import { useState } from "react";
import {
  ActionCard,
  Button,
  Markdown,
  Text,
  type ActionCardState,
  type ActionCardStatus,
} from "@servicetitan/anvil2-ai-kit";

const scheduleTable = `| Job | Technician | Proposed |
| --- | --- | --- |
| #48213 HVAC tune-up | M. Alvarez | Thu 9:00 AM |
| #48227 Water heater install | J. Chen | Thu 1:30 PM |`;

function App() {
  const [state, setState] = useState<ActionCardState>("preaction");
  const [status, setStatus] = useState<ActionCardStatus>("plan-for-approval");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        width: 530,
      }}
    >
      {/* Interactive card — starts in preaction, settles into postaction */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            variant="eyebrow"
            text={
              state === "preaction"
                ? "Before decision — Preaction"
                : "After decision — Postaction"
            }
          />
          {state === "postaction" ? (
            <Button
              label="Reset"
              variant="ghost"
              size="xsmall"
              onPress={() => {
                setStatus("plan-for-approval");
                setState("preaction");
              }}
            />
          ) : null}
        </div>
        <ActionCard
          state={state}
          status={status}
          title="Reschedule two jobs to Thursday"
          description="Atlas found open slots for both technicians."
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

      {/* Settled postaction counterpart for side-by-side comparison */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <Text variant="eyebrow" text="Settled in chat — Postaction" />
        <ActionCard
          state="postaction"
          status="approved"
          title="Reschedule two jobs to Thursday"
          content={<Markdown source={scheduleTable} />}
        />
      </div>
    </div>
  );
}

export default App;
