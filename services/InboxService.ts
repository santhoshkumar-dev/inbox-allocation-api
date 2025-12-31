import { InboxRepository } from "../repositories/InboxRepository";

export class InboxService {
  constructor(private repo: InboxRepository) {}

  createInboxItem(id: string) {
    return this.repo.create(id);
  }

  getInboxItem(id: string) {
    return this.repo.findById(id);
  }

  getAllInboxItems() {
    return this.repo.findAll();
  }

  getPendingInboxItems() {
    return this.repo.findPending();
  }

  assignInboxItem(itemId: string, operatorId: string) {
    return this.repo.updateStatus(itemId, "ASSIGNED", operatorId);
  }

  unassignInboxItem(itemId: string) {
    return this.repo.updateStatus(itemId, "PENDING");
  }
}
