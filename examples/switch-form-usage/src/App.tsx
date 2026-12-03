import { Flex, Switch, Text, TextField } from "@servicetitan/anvil2";
import { useState } from "react";

function ShippingAddressForm({ defaultBilling }: { defaultBilling: boolean }) {
  const [differentBilling, setDifferentBilling] = useState(defaultBilling);

  return (
    <Flex direction="column" gap={6}>
      <Text variant="headline" el="h3" size="medium">
        Shipping address
      </Text>
      <TextField label="Shipping address" defaultValue="42 Wallaby Way" />
      <Switch
        label="Use different billing address"
        value="different-billing"
        checked={differentBilling}
        onChange={(_e, { checked }) => setDifferentBilling(checked)}
      />
      {differentBilling && (
        <TextField
          label="Billing address"
          defaultValue="742 Evergreen Terrace"
        />
      )}
    </Flex>
  );
}

function App() {
  return (
    <Flex gap={8} alignItems="flex-start">
      <ShippingAddressForm defaultBilling={false} />
      <ShippingAddressForm defaultBilling />
    </Flex>
  );
}

export default App;
