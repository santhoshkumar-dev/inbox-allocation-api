import { OperatorRepository } from "../repositories/OperatorRepository";
import { OperatorStatus } from "../models/types";

export class OperatorService {
  constructor(private repo: OperatorRepository) {}

  createOperator(id: string, status: OperatorStatus) {
    return this.repo.create(id, status);
  }

  getOperator(id: string) {
    return this.repo.findById(id);
  }

  getAllOperators() {
    return this.repo.findAll();
  }

  setOperatorStatus(id: string, status: OperatorStatus) {
    return this.repo.updateStatus(id, status);
  }

  assignItemToOperator(operatorId: string, itemId: string) {
    return this.repo.assignItem(operatorId, itemId);
  }

  unassignOperator(operatorId: string) {
    return this.repo.unassignItem(operatorId);
  }

  getAvailableOperators() {
    return this.repo.findAvailable();
  }
}
