import { OperatorModel } from "../models/Operator";
import { OperatorStatus } from "../models/types";

export class OperatorRepository {
  create(id: string, status: OperatorStatus) {
    return new OperatorModel({ id, status }).save();
  }

  findById(id: string) {
    return OperatorModel.findOne({ id });
  }

  findAll() {
    return OperatorModel.find();
  }

  findAvailable() {
    return OperatorModel.find({ status: "ONLINE", currentItemId: { $exists: false } });
  }

  findFirstAvailable() {
    return OperatorModel.findOne({ status: "ONLINE", currentItemId: { $exists: false } });
  }

  updateStatus(id: string, status: OperatorStatus) {
    return OperatorModel.findOneAndUpdate({ id }, { status }, { new: true });
  }

  assignItem(id: string, itemId: string) {
    return OperatorModel.findOneAndUpdate(
      { id },
      { currentItemId: itemId, lastAssignedAt: new Date() },
      { new: true }
    );
  }

  unassignItem(id: string) {
    return OperatorModel.findOneAndUpdate(
      { id },
      { $unset: { currentItemId: "" } },
      { new: true }
    );
  }
}
