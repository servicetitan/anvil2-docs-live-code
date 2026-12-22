import { Checkbox, Flex } from "@servicetitan/anvil2";
import { useState } from "react";

type ListItem = {
  label: string;
  checked: boolean;
  indeterminate?: boolean;
  childrenNodes?: ListItem[];
};

function App() {
  const [list, setList] = useState<ListItem[]>([
    {
      label: "Income statement",
      checked: false,
      childrenNodes: [
        {
          label: "Income",
          checked: false,
        },
        {
          label: "Expense",
          checked: false,
        },
      ],
    },
    {
      label: "Balance sheet",
      checked: true,
      indeterminate: true,
      childrenNodes: [
        {
          label: "Asset",
          checked: true,
        },
        {
          label: "Liabilities",
          checked: false,
        },
      ],
    },
  ]);

  // Note: this only works with 2 level
  const handleUpdate = (position: number, parent?: number) => {
    const newArr = [...list];
    if (typeof parent !== "undefined") {
      const parentItem = newArr[parent];
      const childrenNodes = parentItem?.childrenNodes;
      const child = childrenNodes?.[position];
      if (
        parentItem &&
        childrenNodes &&
        child &&
        Array.isArray(childrenNodes) &&
        childrenNodes.length > 0
      ) {
        child.checked = !child.checked;
        parentItem.childrenNodes = childrenNodes;

        // Check parent if all childrenNodes are checked
        if (childrenNodes.every((item) => item.checked)) {
          parentItem.indeterminate = false;
          parentItem.checked = true;
        }
        // Indeterminate parent if childrenNodes are partially checked
        else if (childrenNodes.some((item) => item.checked === true)) {
          parentItem.indeterminate = true;
        }

        // Uncheck parent if all childrenNodes are unchecked
        else if (childrenNodes.every((item) => item.checked === false)) {
          parentItem.checked = false;
          parentItem.indeterminate = false;
        }
      }
    } else {
      const item = newArr[position];
      if (item?.childrenNodes) {
        const newState = !item.checked;
        item.checked = newState;
        item.indeterminate = false;
        item.childrenNodes.forEach((child) => (child.checked = newState));
      } else if (item) {
        item.checked = !item.checked;
      }
    }
    setList(newArr);
  };

  const createNodes = (list: ListItem[], parent?: number) => {
    return (
      <ul
        style={{
          listStyle: "none",
          paddingInlineStart: parent != null ? "2.5rem" : 0,
        }}
      >
        {list.map((item, i) => {
          return (
            <li key={i}>
              <Checkbox
                indeterminate={item.indeterminate}
                checked={item.checked}
                label={item.label}
                onClick={() => handleUpdate(i, parent)}
              />
              {item.childrenNodes &&
                Array.isArray(item.childrenNodes) &&
                item.childrenNodes.length > 0 &&
                createNodes(item.childrenNodes, i)}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <Flex direction="column" gap="4">
      {createNodes(list)}
    </Flex>
  );
}

export default App;
