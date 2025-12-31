import { Router } from "express";
import { OperatorController } from "../controllers/OperatorController";

export const createOperatorRoutes = (c: OperatorController) => {
  const r = Router();
  r.post("/", c.createOperator);
  r.get("/", c.getAllOperators);
  r.get("/:id", c.getOperator);
  r.patch("/:id/status", c.updateStatus);
  return r;
};
