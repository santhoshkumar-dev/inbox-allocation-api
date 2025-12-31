export type InboxItemStatus = "PENDING" | "ASSIGNED";
export type OperatorStatus = "ONLINE" | "OFFLINE";

export interface IInboxItem {
  id: string;
  status: InboxItemStatus;
  assignedTo?: string;
  createdAt: Date;
  assignedAt?: Date;
}

export interface IOperator {
  id: string;
  status: OperatorStatus;
  currentItemId?: string;
  lastAssignedAt?: Date;
}

export interface AllocationResult {
  success: boolean;
  inboxItem?: IInboxItem;
  operator?: IOperator;
  message?: string;
}
