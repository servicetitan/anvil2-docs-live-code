import { Grid, Switch } from "@servicetitan/anvil2";

function App() {
  return (
    <Grid templateColumns="auto auto" columnGap={14} rowGap={6}>
      <Switch label="Label" value="label-off" />
      <Switch aria-label="Label" value="no-label-off" />
      <Switch label="Label" value="label-on" defaultChecked />
      <Switch aria-label="Label" value="no-label-on" defaultChecked />
    </Grid>
  );
}

export default App;
