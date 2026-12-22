import { useState } from "react";
import { DndSort } from "@servicetitan/anvil2";

type Items = {
  [key: string | number]: { name: string; type: string };
};

type Order = (string | number)[];

const teams: Items = {
  A: { name: "Card Content", type: "item" },
};

function App() {
  const [order, _setOrder] = useState<Order>(["A"]);

  return (
    <DndSort>
      {order.map((itemId) => {
        const team = teams[itemId];
        if (!team) return null;
        return (
          <DndSort.Card
            key={itemId}
            label={team.name}
            id={itemId}
            alignItems="center"
          >
            {team.name}
          </DndSort.Card>
        );
      })}
    </DndSort>
  );
}

export default App;
