import mongoose, { Schema, Document } from "mongoose";
import { IOperator } from "./types";

export interface OperatorDocument extends IOperator, Document {}

const OperatorSchema = new Schema<OperatorDocument>({
  id: { type: String, required: true, unique: true, index: true },
  status: { type: String, enum: ["ONLINE", "OFFLINE"], default: "OFFLINE", index: true },
  currentItemId: { type: String },
  lastAssignedAt: { type: Date }
});

export const OperatorModel = mongoose.model<OperatorDocument>("Operator", OperatorSchema);
