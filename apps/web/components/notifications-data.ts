export type NotificationType =
  | "escalation"
  | "overdue_alert"
  | "reminder"
  | "status_update"
  | "expiry_warning";

export type NotificationStatus = "delivered" | "sent" | "failed";

export type NotificationChannel = "telegram";

export type NotificationLogLevel = "info" | "success" | "warning" | "error";

export type NotificationRecord = {
  id: string;
  sentAt: string;
  type: NotificationType;
  channel: NotificationChannel;
  recipient: string;
  recipientRole: string;
  store: string;
  storeId: string;
  product: string;
  batchId: string;
  messagePreview: string;
  status: NotificationStatus;
};

export type NotificationMetadataItem = {
  label: string;
  value: string;
};

export type NotificationLogItem = {
  timestamp: string;
  level: NotificationLogLevel;
  message: string;
};

export type NotificationDetailRecord = NotificationRecord & {
  sentBy: string;
  externalId: string;
  attempts: number;
  lastAttemptAt: string;
  fullMessage: string;
  failureReason?: string;
  metadata: NotificationMetadataItem[];
  deliveryLog: NotificationLogItem[];
};

export const notificationRecords: NotificationRecord[] = [
  {
    id: "ntf-001",
    sentAt: "Apr 22, 12:31 PM",
    type: "escalation",
    channel: "telegram",
    recipient: "Sarah Johnson",
    recipientRole: "Store Manager",
    store: "Sunrise Mall",
    storeId: "st-001",
    product: "Fresh Chicken Breast 500g",
    batchId: "batch-0481",
    messagePreview:
      "Escalation: Missing inventory for Fresh Chicken Breast at Sunrise Mall. Investigation required.",
    status: "delivered",
  },
  {
    id: "ntf-002",
    sentAt: "Apr 22, 11:00 AM",
    type: "overdue_alert",
    channel: "telegram",
    recipient: "Sarah Johnson",
    recipientRole: "Store Manager",
    store: "Downtown Metro",
    storeId: "st-002",
    product: "Sourdough Bread Loaf",
    batchId: "batch-0484",
    messagePreview:
      "OVERDUE: Sourdough Bread Loaf (24 pcs) at Downtown Metro expired today.",
    status: "delivered",
  },
  {
    id: "ntf-003",
    sentAt: "Apr 22, 11:00 AM",
    type: "reminder",
    channel: "telegram",
    recipient: "Mike Chen",
    recipientRole: "Manager",
    store: "Westside Plaza",
    storeId: "st-003",
    product: "Organic Whole Milk 1L",
    batchId: "batch-0479",
    messagePreview:
      "Reminder: Organic Whole Milk 1L (36 pcs) at Westside Plaza is still pending check.",
    status: "sent",
  },
  {
    id: "ntf-004",
    sentAt: "Apr 21, 7:01 PM",
    type: "status_update",
    channel: "telegram",
    recipient: "Emily Davis",
    recipientRole: "User",
    store: "Harbor Point",
    storeId: "st-004",
    product: "Cheddar Cheese Block 300g",
    batchId: "batch-0478",
    messagePreview:
      "Batch completed: Cheddar Cheese Block checked and confirmed OK.",
    status: "delivered",
  },
  {
    id: "ntf-005",
    sentAt: "Apr 21, 1:16 PM",
    type: "escalation",
    channel: "telegram",
    recipient: "Sarah Johnson",
    recipientRole: "Store Manager",
    store: "Harbor Point",
    storeId: "st-004",
    product: "Greek Yogurt 200g",
    batchId: "batch-0477",
    messagePreview:
      "Escalation: Emily Davis requests approval for a bulk discount on Greek Yogurt.",
    status: "delivered",
  },
  {
    id: "ntf-006",
    sentAt: "Apr 21, 11:00 AM",
    type: "expiry_warning",
    channel: "telegram",
    recipient: "Tom Baker",
    recipientRole: "Manager",
    store: "Downtown Metro",
    storeId: "st-002",
    product: "Organic Whole Milk 1L",
    batchId: "batch-0476",
    messagePreview:
      "Expiry alert: Organic Whole Milk 1L (48 pcs) at Downtown Metro expires soon.",
    status: "delivered",
  },
  {
    id: "ntf-007",
    sentAt: "Apr 21, 11:00 AM",
    type: "expiry_warning",
    channel: "telegram",
    recipient: "Tom Baker",
    recipientRole: "Manager",
    store: "Downtown Metro",
    storeId: "st-002",
    product: "Mixed Salad Pack 250g",
    batchId: "batch-0475",
    messagePreview:
      "Expiry alert: Mixed Salad Pack 250g (20 packs) expires tomorrow. Please review.",
    status: "delivered",
  },
  {
    id: "ntf-008",
    sentAt: "Apr 20, 11:00 AM",
    type: "expiry_warning",
    channel: "telegram",
    recipient: "Mike Chen",
    recipientRole: "Manager",
    store: "Westside Plaza",
    storeId: "st-003",
    product: "Fresh Chicken Breast 500g",
    batchId: "batch-0474",
    messagePreview:
      "Expiry alert: Fresh Chicken Breast 500g (30 kg) at Westside Plaza expires soon.",
    status: "delivered",
  },
  {
    id: "ntf-009",
    sentAt: "Apr 20, 10:12 AM",
    type: "reminder",
    channel: "telegram",
    recipient: "Olivia Carter",
    recipientRole: "Store Manager",
    store: "Northside Market",
    storeId: "st-006",
    product: "Caesar Salad Bowl 320g",
    batchId: "batch-0489",
    messagePreview:
      "Reminder delivery failed for Caesar Salad Bowl 320g at Northside Market. Retry required.",
    status: "failed",
  },
];

export const notificationDetails: Record<string, NotificationDetailRecord> = {
  "ntf-001": {
    ...notificationRecords[0],
    sentBy: "n8n workflow: expiry_escalation",
    externalId: "tg-msg-541201",
    attempts: 1,
    lastAttemptAt: "Apr 22, 12:31 PM",
    fullMessage:
      "Escalation required.\nStore: Sunrise Mall\nProduct: Fresh Chicken Breast 500g\nBatch: BATCH-0481\nIssue: Product was marked as not found during shelf check.\nAction requested: Review inventory discrepancy and confirm next step.",
    metadata: [
      { label: "Workflow", value: "expiry_escalation" },
      { label: "Triggered by", value: "Batch flagged as not_found" },
      { label: "Priority", value: "High" },
      { label: "Chat ID", value: "289154771" },
    ],
    deliveryLog: [
      { timestamp: "Apr 22, 12:31:02 PM", level: "info", message: "Payload generated for Telegram delivery." },
      { timestamp: "Apr 22, 12:31:03 PM", level: "success", message: "Message accepted by Telegram API." },
      { timestamp: "Apr 22, 12:31:05 PM", level: "success", message: "Delivery confirmed for recipient Sarah Johnson." },
    ],
  },
  "ntf-002": {
    ...notificationRecords[1],
    sentBy: "n8n workflow: overdue_alert",
    externalId: "tg-msg-541188",
    attempts: 1,
    lastAttemptAt: "Apr 22, 11:00 AM",
    fullMessage:
      "OVERDUE alert.\nStore: Downtown Metro\nProduct: Sourdough Bread Loaf\nBatch: BATCH-0484\nQuantity: 24 pcs\nExpiry date: Apr 22\nPlease remove or discount the batch and leave a note in CRM.",
    metadata: [
      { label: "Workflow", value: "overdue_alert" },
      { label: "Triggered by", value: "Expiry date reached" },
      { label: "Priority", value: "Critical" },
      { label: "Chat ID", value: "289154771" },
    ],
    deliveryLog: [
      { timestamp: "Apr 22, 10:59:59 AM", level: "info", message: "Overdue alert prepared for queue dispatch." },
      { timestamp: "Apr 22, 11:00:01 AM", level: "success", message: "Telegram API accepted the overdue message." },
      { timestamp: "Apr 22, 11:00:03 AM", level: "success", message: "Delivery marked as completed." },
    ],
  },
  "ntf-003": {
    ...notificationRecords[2],
    sentBy: "n8n workflow: pending_reminder",
    externalId: "tg-msg-541184",
    attempts: 1,
    lastAttemptAt: "Apr 22, 11:00 AM",
    fullMessage:
      "Reminder.\nStore: Westside Plaza\nProduct: Organic Whole Milk 1L\nBatch: BATCH-0479\nStatus: Pending check\nPlease review the batch and submit an action in Telegram.",
    metadata: [
      { label: "Workflow", value: "pending_reminder" },
      { label: "Triggered by", value: "No employee action after first alert" },
      { label: "Priority", value: "Medium" },
      { label: "Chat ID", value: "403991255" },
    ],
    deliveryLog: [
      { timestamp: "Apr 22, 10:59:58 AM", level: "info", message: "Reminder added to delivery queue." },
      { timestamp: "Apr 22, 11:00:01 AM", level: "success", message: "Telegram API returned message id tg-msg-541184." },
      { timestamp: "Apr 22, 11:00:01 AM", level: "info", message: "Waiting for delivery receipt from Telegram." },
    ],
  },
  "ntf-004": {
    ...notificationRecords[3],
    sentBy: "n8n workflow: batch_status_update",
    externalId: "tg-msg-541019",
    attempts: 1,
    lastAttemptAt: "Apr 21, 7:01 PM",
    fullMessage:
      "Status update.\nStore: Harbor Point\nProduct: Cheddar Cheese Block 300g\nBatch: BATCH-0478\nResolution: Checked OK\nThe batch case has been completed.",
    metadata: [
      { label: "Workflow", value: "batch_status_update" },
      { label: "Triggered by", value: "Batch moved to completed" },
      { label: "Priority", value: "Normal" },
      { label: "Chat ID", value: "504221843" },
    ],
    deliveryLog: [
      { timestamp: "Apr 21, 7:00:58 PM", level: "info", message: "Completion update created." },
      { timestamp: "Apr 21, 7:01:00 PM", level: "success", message: "Telegram delivery request accepted." },
      { timestamp: "Apr 21, 7:01:01 PM", level: "success", message: "Delivery receipt received." },
    ],
  },
  "ntf-005": {
    ...notificationRecords[4],
    sentBy: "n8n workflow: manager_escalation",
    externalId: "tg-msg-540884",
    attempts: 1,
    lastAttemptAt: "Apr 21, 1:16 PM",
    fullMessage:
      "Escalation request.\nStore: Harbor Point\nProduct: Greek Yogurt 200g\nBatch: BATCH-0477\nEmployee request: approve a bulk discount before expiry.\nPlease review and update the case decision in CRM.",
    metadata: [
      { label: "Workflow", value: "manager_escalation" },
      { label: "Triggered by", value: "Discussion required" },
      { label: "Priority", value: "High" },
      { label: "Chat ID", value: "289154771" },
    ],
    deliveryLog: [
      { timestamp: "Apr 21, 1:15:58 PM", level: "info", message: "Escalation payload assembled." },
      { timestamp: "Apr 21, 1:16:00 PM", level: "success", message: "Telegram message sent to manager." },
      { timestamp: "Apr 21, 1:16:03 PM", level: "success", message: "Message marked as delivered." },
    ],
  },
  "ntf-006": {
    ...notificationRecords[5],
    sentBy: "n8n workflow: expiry_warning",
    externalId: "tg-msg-540771",
    attempts: 1,
    lastAttemptAt: "Apr 21, 11:00 AM",
    fullMessage:
      "Expiry warning.\nStore: Downtown Metro\nProduct: Organic Whole Milk 1L\nBatch: BATCH-0476\nQuantity: 48 pcs\nExpiry window reached. Please inspect and confirm action.",
    metadata: [
      { label: "Workflow", value: "expiry_warning" },
      { label: "Triggered by", value: "Threshold: 2 days before expiry" },
      { label: "Priority", value: "Medium" },
      { label: "Chat ID", value: "392771120" },
    ],
    deliveryLog: [
      { timestamp: "Apr 21, 10:59:56 AM", level: "info", message: "Expiry warning generated." },
      { timestamp: "Apr 21, 11:00:00 AM", level: "success", message: "Telegram accepted the notification." },
      { timestamp: "Apr 21, 11:00:02 AM", level: "success", message: "Delivery confirmed." },
    ],
  },
  "ntf-007": {
    ...notificationRecords[6],
    sentBy: "n8n workflow: expiry_warning",
    externalId: "tg-msg-540772",
    attempts: 1,
    lastAttemptAt: "Apr 21, 11:00 AM",
    fullMessage:
      "Expiry warning.\nStore: Downtown Metro\nProduct: Mixed Salad Pack 250g\nBatch: BATCH-0475\nQuantity: 20 packs\nThe batch expires tomorrow. Please inspect shelf placement and respond.",
    metadata: [
      { label: "Workflow", value: "expiry_warning" },
      { label: "Triggered by", value: "Threshold: 1 day before expiry" },
      { label: "Priority", value: "Medium" },
      { label: "Chat ID", value: "392771120" },
    ],
    deliveryLog: [
      { timestamp: "Apr 21, 10:59:56 AM", level: "info", message: "Near-expiry event created." },
      { timestamp: "Apr 21, 11:00:00 AM", level: "success", message: "Telegram message queued and accepted." },
      { timestamp: "Apr 21, 11:00:02 AM", level: "success", message: "Delivery receipt received." },
    ],
  },
  "ntf-008": {
    ...notificationRecords[7],
    sentBy: "n8n workflow: expiry_warning",
    externalId: "tg-msg-539991",
    attempts: 1,
    lastAttemptAt: "Apr 20, 11:00 AM",
    fullMessage:
      "Expiry warning.\nStore: Westside Plaza\nProduct: Fresh Chicken Breast 500g\nBatch: BATCH-0474\nQuantity: 30 kg\nPlease check cold shelf placement and select the required action in Telegram.",
    metadata: [
      { label: "Workflow", value: "expiry_warning" },
      { label: "Triggered by", value: "Threshold: 2 days before expiry" },
      { label: "Priority", value: "Medium" },
      { label: "Chat ID", value: "403991255" },
    ],
    deliveryLog: [
      { timestamp: "Apr 20, 10:59:58 AM", level: "info", message: "Warning created from batch schedule." },
      { timestamp: "Apr 20, 11:00:00 AM", level: "success", message: "Telegram API accepted the request." },
      { timestamp: "Apr 20, 11:00:03 AM", level: "success", message: "Delivery confirmed." },
    ],
  },
  "ntf-009": {
    ...notificationRecords[8],
    sentBy: "n8n workflow: pending_reminder",
    externalId: "tg-msg-539944",
    attempts: 3,
    lastAttemptAt: "Apr 20, 10:14 AM",
    fullMessage:
      "Reminder.\nStore: Northside Market\nProduct: Caesar Salad Bowl 320g\nBatch: BATCH-0489\nStatus: Pending check\nPlease review the product and confirm the action from Telegram.",
    failureReason: "Telegram API rejected the request because the chat was unavailable for the current user.",
    metadata: [
      { label: "Workflow", value: "pending_reminder" },
      { label: "Triggered by", value: "No response after first warning" },
      { label: "Priority", value: "High" },
      { label: "Chat ID", value: "618882441" },
    ],
    deliveryLog: [
      { timestamp: "Apr 20, 10:12:01 AM", level: "info", message: "Reminder created and queued for Telegram delivery." },
      { timestamp: "Apr 20, 10:12:02 AM", level: "warning", message: "First attempt timed out after 5 seconds. Scheduling retry." },
      { timestamp: "Apr 20, 10:13:08 AM", level: "warning", message: "Second attempt returned HTTP 429. Backoff applied for 60 seconds." },
      { timestamp: "Apr 20, 10:14:12 AM", level: "error", message: "Final attempt failed: chat not found for recipient Olivia Carter." },
    ],
  },
};
