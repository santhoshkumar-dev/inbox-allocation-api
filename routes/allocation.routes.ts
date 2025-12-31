import { Router } from "express";
import { AllocationController } from "../controllers/AllocationController";

export const createAllocationRoutes = (c: AllocationController) => {
  const r = Router();
  r.post("/allocate", c.allocate);
  return r;
};
