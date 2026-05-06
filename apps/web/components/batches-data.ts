export type BatchStatus =
  | "new"
  | "pending"
  | "reviewed"
  | "discussionRequired"
  | "completed"
  | "overdue";

export type BatchAction = "none" | "discounted" | "removed" | "checkedOk";

export type BatchTimelineItem = {
  title: string;
  meta: string;
};

export type BatchNotificationItem = {
  title: string;
  body: string;
  meta: string;
};

export type BatchEscalation = {
  reason: string;
};

export type BatchDetailRecord = {
  status: BatchStatus;
  product: string;
  store: string;
  quantity: string;
  expiryDate: string;
  deliveryDate: string;
  daysUntilExpiry: string;
  assignedTo: string;
  notified: string;
  category: string;
  actionTaken: BatchAction;
  employeeNote: string;
  discussionRequired: boolean;
  adminDecision: string;
  escalation: BatchEscalation | null;
  timeline: BatchTimelineItem[];
  notifications: BatchNotificationItem[];
};

export type BatchRecord = {
  id: string;
  product: string;
  category: string;
  store: string;
  quantity: number;
  expiry: string;
  expiryHint: string;
  delivery: string;
  notified: string;
  status: BatchStatus;
  action: BatchAction;
  flagged: boolean;
  escalated: boolean;
};

export const batchRecords: BatchRecord[] = [
  {
    id: "batch-0481",
    product: "Organic Whole Milk 1L",
    category: "Dairy",
    store: "Downtown Metro",
    quantity: 48,
    expiry: "Apr 24, 2026",
    expiryHint: "2d remaining",
    delivery: "Apr 10",
    notified: "3d",
    status: "pending",
    action: "none",
    flagged: false,
    escalated: false,
  },
  {
    id: "batch-0482",
    product: "Sourdough Bread Loaf",
    category: "Bakery",
    store: "Downtown Metro",
    quantity: 24,
    expiry: "Apr 23, 2026",
    expiryHint: "1d remaining",
    delivery: "Apr 20",
    notified: "2d",
    status: "overdue",
    action: "none",
    flagged: false,
    escalated: false,
  },
  {
    id: "batch-0483",
    product: "Fresh Chicken Breast 500g",
    category: "Meat",
    store: "Westside Plaza",
    quantity: 30,
    expiry: "Apr 25, 2026",
    expiryHint: "3d remaining",
    delivery: "Apr 18",
    notified: "5d",
    status: "reviewed",
    action: "discounted",
    flagged: false,
    escalated: false,
  },
  {
    id: "batch-0484",
    product: "Greek Yogurt 200g",
    category: "Dairy",
    store: "Harbor Point",
    quantity: 60,
    expiry: "Apr 26, 2026",
    expiryHint: "4d remaining",
    delivery: "Apr 12",
    notified: "4d",
    status: "discussionRequired",
    action: "none",
    flagged: true,
    escalated: true,
  },
  {
    id: "batch-0485",
    product: "Orange Juice 1L",
    category: "Beverages",
    store: "Sunrise Mall",
    quantity: 15,
    expiry: "May 1, 2026",
    expiryHint: "9d remaining",
    delivery: "Apr 8",
    notified: "—",
    status: "new",
    action: "none",
    flagged: false,
    escalated: false,
  },
  {
    id: "batch-0486",
    product: "Mixed Salad Pack 250g",
    category: "Produce",
    store: "Downtown Metro",
    quantity: 20,
    expiry: "Apr 22, 2026",
    expiryHint: "0d overdue",
    delivery: "Apr 19",
    notified: "1d",
    status: "overdue",
    action: "removed",
    flagged: false,
    escalated: false,
  },
  {
    id: "batch-0487",
    product: "Cheddar Cheese Block 300g",
    category: "Dairy",
    store: "Harbor Point",
    quantity: 35,
    expiry: "Apr 28, 2026",
    expiryHint: "6d remaining",
    delivery: "Apr 5",
    notified: "7d",
    status: "completed",
    action: "checkedOk",
    flagged: false,
    escalated: false,
  },
];

export const batchDetails: Record<string, BatchDetailRecord> = {
  "batch-0481": {
    status: "pending",
    product: "Organic Whole Milk 1L",
    store: "Downtown Metro",
    quantity: "48 pcs",
    expiryDate: "Apr 24, 2026",
    deliveryDate: "Apr 10, 2026",
    daysUntilExpiry: "2 days",
    assignedTo: "Tom Baker",
    notified: "Yes (3d before)",
    category: "Dairy",
    actionTaken: "none",
    employeeNote: "",
    discussionRequired: false,
    adminDecision: "",
    escalation: null,
    timeline: [
      {
        title: "Expiry warning sent to Tom Baker via Telegram",
        meta: "System · Apr 21, 11:00 AM",
      },
      {
        title: "Created batch for Organic Whole Milk 1L (48 pcs)",
        meta: "Sarah Johnson · Apr 10, 12:00 PM",
      },
    ],
    notifications: [
      {
        title: "Expiry Warning",
        body: "Expiry alert: Organic Whole Milk 1L (48 pcs) at Downtown Metro expires on Apr 24. Please check and take action.",
        meta: "Apr 21, 11:00 AM",
      },
    ],
  },
  "batch-0484": {
    status: "discussionRequired",
    product: "Greek Yogurt 200g",
    store: "Harbor Point",
    quantity: "60 pcs",
    expiryDate: "Apr 26, 2026",
    deliveryDate: "Apr 12, 2026",
    daysUntilExpiry: "4 days",
    assignedTo: "Emily Davis",
    notified: "Yes (4d before)",
    category: "Dairy",
    actionTaken: "none",
    employeeNote: "Large quantity remaining, need manager approval for markdown",
    discussionRequired: true,
    adminDecision: "",
    escalation: {
      reason: "60 units remaining, expiring in 4 days, requesting bulk discount approval",
    },
    timeline: [
      {
        title: "Escalated Greek Yogurt batch - large quantity expiring soon",
        meta: "Emily Davis · Apr 21, 1:15 PM",
      },
    ],
    notifications: [
      {
        title: "Escalation",
        body: "Escalation: Emily Davis requests approval for bulk discount on Greek Yogurt (60 pcs) at Harbor Point.",
        meta: "Apr 21, 1:16 PM",
      },
    ],
  },
};
