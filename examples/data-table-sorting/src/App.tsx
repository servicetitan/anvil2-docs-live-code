import {
  DataTable,
  createColumnHelper,
  chipsFormatter,
  currencyFormatter,
  type TableRow,
} from "@servicetitan/anvil2/beta";

type Status = "pending" | "shipped" | "processing" | "completed" | "cancelled";
type PaymentType =
  | "credit_card"
  | "cash"
  | "bank_transfer"
  | "check"
  | "paypal";

type StatusValue = OrderData["status"];

type OrderData = {
  id: string;
  amount: number;
  status?: Status[];
  order_date: string;
  payment_type: PaymentType;
};

const data: TableRow<OrderData>[] = [
  {
    id: "ORD-2024-001",
    amount: 2450.75,
    status: ["completed"],
    order_date: "09/15/2024",
    payment_type: "credit_card",
  },
  {
    id: "ORD-2024-002",
    amount: 15750.0,
    status: ["shipped"],
    order_date: "09/18/2024",
    payment_type: "bank_transfer",
  },
  {
    id: "ORD-2024-003",
    amount: 89.99,
    status: ["pending"],
    order_date: "09/20/2024",
    payment_type: "paypal",
  },
  {
    id: "ORD-2024-004",
    amount: 1200.5,
    status: ["processing"],
    order_date: "09/12/2024",
    payment_type: "credit_card",
  },
  {
    id: "ORD-2024-005",
    amount: 0.0,
    status: ["cancelled"],
    order_date: "09/10/2024",
    payment_type: "credit_card",
  },
  {
    id: "ORD-2024-006",
    amount: 8925.0,
    status: ["completed"],
    order_date: "08/28/2024",
    payment_type: "check",
  },
  {
    id: "ORD-2024-007",
    amount: 45.99,
    status: ["shipped"],
    order_date: "09/21/2024",
    payment_type: "cash",
  },
  {
    id: "ORD-2024-008",
    amount: 3780.25,
    status: ["processing"],
    order_date: "09/19/2024",
    payment_type: "bank_transfer",
  },
  {
    id: "ORD-2024-009",
    amount: 156.78,
    status: ["completed"],
    order_date: "09/14/2024",
    payment_type: "paypal",
  },
  {
    id: "ORD-2024-010",
    amount: 2100.0,
    status: ["shipped", "cancelled"],
    order_date: "09/22/2024",
    payment_type: "credit_card",
  },
];

const createColumn = createColumnHelper<OrderData>();

const statusOrder: Record<Status, number> = {
  pending: 1,
  processing: 2,
  shipped: 3,
  completed: 4,
  cancelled: 5,
};

const formatStatus = (value: StatusValue) =>
  chipsFormatter(
    value?.map((status) => ({
      label: status.charAt(0).toUpperCase() + status.slice(1),
      color:
        status === "pending"
          ? "#f59e0b"
          : status === "shipped"
            ? "#8b5cf6"
            : status === "processing"
              ? "#3b82f6"
              : status === "completed"
                ? "#10b981"
                : "#ef4444",
    })),
  );

const sortStatus = (valueA: StatusValue, valueB: StatusValue) => {
  const firstA = valueA?.[0];
  const firstB = valueB?.[0];
  const statusA = firstA ? statusOrder[firstA] : 999;
  const statusB = firstB ? statusOrder[firstB] : 999;

  return statusA - statusB;
};

const formatPaymentType = (value: PaymentType) => (
  <span>
    {value === "credit_card"
      ? "Credit Card"
      : value === "cash"
        ? "Cash"
        : value === "bank_transfer"
          ? "Bank Transfer"
          : value === "check"
            ? "Check"
            : value === "paypal"
              ? "PayPal"
              : value}
  </span>
);

const columns = [
  createColumn("id", {
    header: { label: "Order ID" },
    sortable: true,
    resizable: true,
    minWidth: 130,
    footerContent: (
      <span>
        <b>Total:</b> {data.length}
      </span>
    ),
  }),
  createColumn("amount", {
    header: { label: "Amount" },
    renderCell: (value: OrderData["amount"]) => currencyFormatter(value),
    sortable: true,
    footerContent: [
      <span key="total">
        {currencyFormatter(data.reduce((acc, row) => acc + row.amount, 0))}
      </span>,
      <span key="average">
        {currencyFormatter(
          data.reduce((acc, row) => acc + row.amount, 0) / data.length,
        )}{" "}
        (avg)
      </span>,
    ],
  }),
  createColumn("status", {
    header: { label: "Status" },
    resizable: true,
    renderCell: (value: StatusValue) => formatStatus(value),
    sortable: sortStatus,
  }),
  createColumn("order_date", {
    header: { label: "Order Date" },
    sortable: true,
  }),
  createColumn("payment_type", {
    header: { label: "Payment Type" },
    renderCell: (value: PaymentType) => formatPaymentType(value),
    sortable: true,
    minWidth: 150,
  }),
];

function App() {
  return (
    <DataTable
      data={data}
      columns={columns}
      defaultSortedColumn={{ id: "status", desc: false }}
    />
  );
}

export default App;
