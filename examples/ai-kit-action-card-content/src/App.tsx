import { useState } from "react";
import {
  ActionCard,
  Checkbox,
  Text,
  type ActionCardState,
} from "@servicetitan/anvil2-ai-kit";

const jobs = [
  { id: "48213", label: "Job #48213 · HVAC tune-up (Thu 9:00 AM)" },
  { id: "48227", label: "Job #48227 · Water heater install (Thu 1:30 PM)" },
];

function App() {
  const [selected, setSelected] = useState<string[]>(["48213", "48227"]);
  const [state, setState] = useState<ActionCardState>("preaction");

  const toggle = (id: string, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id),
    );
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        width: 530,
      }}
    >
      {/* Supporting notes in the body */}
      <ActionCard
        status="plan-for-approval"
        title="Move visits after the storm warning lifts"
        content={
          <>
            <Text
              variant="body"
              size="compact"
              text="The customer asked to reschedule all outdoor inspections."
            />
            <Text
              variant="body"
              size="compact"
              text="Each technician keeps their original route order."
            />
          </>
        }
        actions={[
          { label: "Approve", variant: "primary", onPress: () => {} },
          { label: "Edit plan", variant: "secondary", onPress: () => {} },
        ]}
      />

      {/* Interactive controls in the body driving footer state */}
      <ActionCard
        state={state}
        status={state === "postaction" ? "approved" : "action-needed"}
        title="Select jobs to reschedule to Thursday"
        content={jobs.map((job) => (
          <Checkbox
            key={job.id}
            label={job.label}
            isSelected={selected.includes(job.id)}
            isDisabled={state === "postaction"}
            onChange={(checked) => toggle(job.id, checked)}
          />
        ))}
        actions={[
          {
            label:
              selected.length > 0 ? `Approve (${selected.length})` : "Approve",
            variant: "primary",
            isDisabled: selected.length === 0,
            onPress: () => setState("postaction"),
          },
          { label: "Cancel", variant: "secondary", onPress: () => {} },
        ]}
      />
    </div>
  );
}

export default App;
