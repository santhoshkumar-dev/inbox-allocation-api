import { Router } from "express";
import { InboxController } from "../controllers/InboxController";

export const createInboxRoutes = (c: InboxController) => {
  const r = Router();
  r.post("/", c.createInboxItem);
  r.get("/", c.getAllInboxItems);
  r.get("/pending", c.getPendingInboxItems);
  r.get("/:id", c.getInboxItem);
  return r;
};
