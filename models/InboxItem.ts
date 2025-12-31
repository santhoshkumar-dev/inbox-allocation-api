import mongoose, { Schema, Document } from "mongoose";
import { IInboxItem } from "./types";

export interface InboxItemDocument extends IInboxItem, Document {}

const InboxItemSchema = new Schema<InboxItemDocument>({
  id: { type: String, required: true, unique: true, index: true },
  status: {
    type: String,
    enum: ["PENDING", "ASSIGNED"],
    default: "PENDING",
    index: true,
  },
  assignedTo: { type: String, index: true },
  createdAt: { type: Date, default: Date.now, index: true },
  assignedAt: { type: Date },
});

export const InboxItemModel = mongoose.model<InboxItemDocument>(
  "InboxItem",
  InboxItemSchema
);
