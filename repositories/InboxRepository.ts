import { InboxItemModel } from "../models/InboxItem";
import { InboxItemStatus } from "../models/types";

export class InboxRepository {
  create(id: string) {
    return new InboxItemModel({ id }).save();
  }

  findById(id: string) {
    return InboxItemModel.findOne({ id });
  }

  findAll() {
    return InboxItemModel.find().sort({ createdAt: 1 });
  }

  findPending() {
    return InboxItemModel.find({ status: "PENDING" }).sort({ createdAt: 1 });
  }

  findOldestPending() {
    return InboxItemModel.findOne({ status: "PENDING" }).sort({ createdAt: 1 });
  }

  updateStatus(id: string, status: InboxItemStatus, assignedTo?: string) {
    const update: any = { status };
    if (status === "ASSIGNED") {
      update.assignedTo = assignedTo;
      update.assignedAt = new Date();
    } else {
      update.assignedTo = null;
      update.assignedAt = null;
    }
    return InboxItemModel.findOneAndUpdate({ id }, update, { new: true });
  }

  findExpiredAssignments(graceMs: number) {
    return InboxItemModel.find({
      status: "ASSIGNED",
      assignedAt: { $lt: new Date(Date.now() - graceMs) }
    });
  }
}
