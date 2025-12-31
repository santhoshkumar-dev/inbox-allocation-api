import mongoose from "mongoose";
import { InboxService } from "./InboxService";
import { OperatorService } from "./OperatorService";
import { InboxRepository } from "../repositories/InboxRepository";
import { OperatorRepository } from "../repositories/OperatorRepository";

export class AllocationService {
  constructor(
    private inboxService: InboxService,
    private operatorService: OperatorService,
    private inboxRepo: InboxRepository,
    private operatorRepo: OperatorRepository,
    private graceMs = 30000
  ) {}

  async allocate() {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const item = await this.inboxRepo.findOldestPending();
      const operator = await this.operatorRepo.findFirstAvailable();
      if (!item || !operator) throw new Error("No item or operator");

      const updatedItem = await this.inboxRepo.updateStatus(
        item.id,
        "ASSIGNED",
        operator.id
      );
      const updatedOperator = await this.operatorRepo.assignItem(
        operator.id,
        item.id
      );

      await session.commitTransaction();
      return {
        success: true,
        inboxItem: updatedItem,
        operator: updatedOperator,
      };
    } catch (e: any) {
      await session.abortTransaction();
      return { success: false, message: e.message };
    } finally {
      session.endSession();
    }
  }

  async processGracePeriod() {
    const expired = await this.inboxRepo.findExpiredAssignments(this.graceMs);
    for (const item of expired) {
      if (item.assignedTo) {
        console.log(
          `Releasing item ${item.id} from operator ${item.assignedTo} due to grace period expiry.`
        );
        await this.inboxService.unassignInboxItem(item.id);
        await this.operatorService.unassignOperator(item.assignedTo);
      }
    }
    return expired.length;
  }
}
