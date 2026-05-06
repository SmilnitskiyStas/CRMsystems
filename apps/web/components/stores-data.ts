export type StoreStatus = "active" | "inactive";

export type StoreRecord = {
  id: string;
  code: string;
  name: string;
  address: string;
  manager: string;
  phone: string;
  status: StoreStatus;
  batches: number;
  overdue: number;
  escalated: number;
};

export type StoreActivityItem = {
  title: string;
  meta: string;
  tone: "critical" | "warning" | "info" | "success";
};

export const storeRecords: StoreRecord[] = [
  {
    id: "st-001",
    code: "ST-001",
    name: "Downtown Metro",
    address: "123 Main St, New York",
    manager: "Sarah Johnson",
    phone: "+1-212-555-0101",
    status: "active",
    batches: 5,
    overdue: 2,
    escalated: 0,
  },
  {
    id: "st-002",
    code: "ST-002",
    name: "Westside Plaza",
    address: "456 Oak Ave, Los Angeles",
    manager: "Mike Chen",
    phone: "+1-310-555-0202",
    status: "active",
    batches: 3,
    overdue: 0,
    escalated: 0,
  },
  {
    id: "st-003",
    code: "ST-003",
    name: "Harbor Point",
    address: "789 Bay Blvd, San Francisco",
    manager: "Emily Davis",
    phone: "+1-415-555-0303",
    status: "active",
    batches: 2,
    overdue: 0,
    escalated: 1,
  },
  {
    id: "st-004",
    code: "ST-004",
    name: "Midtown Express",
    address: "321 Elm St, Chicago",
    manager: "James Wilson",
    phone: "+1-312-555-0404",
    status: "inactive",
    batches: 0,
    overdue: 0,
    escalated: 0,
  },
  {
    id: "st-005",
    code: "ST-005",
    name: "Sunrise Mall",
    address: "654 Pine Rd, Miami",
    manager: "Ana Martinez",
    phone: "+1-305-555-0505",
    status: "active",
    batches: 3,
    overdue: 1,
    escalated: 1,
  },
];

export const storeActivityById: Record<string, StoreActivityItem[]> = {
  "st-001": [
    {
      title: "Removed expired Mixed Salad Pack from the shelf",
      meta: "Tom Baker · Apr 22, 10:00 AM",
      tone: "critical",
    },
    {
      title: "Expiry warning sent for Organic Whole Milk batch",
      meta: "System · Apr 21, 11:00 AM",
      tone: "warning",
    },
    {
      title: "Daily stock review completed for fresh products",
      meta: "Sarah Johnson · Apr 21, 8:30 AM",
      tone: "success",
    },
  ],
  "st-002": [
    {
      title: "Chicken breast batch reviewed and discounted",
      meta: "Mike Chen · Apr 21, 4:20 PM",
      tone: "success",
    },
  ],
  "st-003": [
    {
      title: "Greek Yogurt batch escalated for bulk discount approval",
      meta: "Emily Davis · Apr 21, 1:15 PM",
      tone: "critical",
    },
  ],
  "st-004": [
    {
      title: "Store inactive, no active batch movements",
      meta: "System · Apr 18, 9:00 AM",
      tone: "info",
    },
  ],
  "st-005": [
    {
      title: "Orange Juice batch flagged for close expiry follow-up",
      meta: "Ana Martinez · Apr 21, 3:45 PM",
      tone: "warning",
    },
    {
      title: "Escalation created for Sunrise Mall inventory review",
      meta: "Ana Martinez · Apr 21, 4:10 PM",
      tone: "critical",
    },
  ],
};
