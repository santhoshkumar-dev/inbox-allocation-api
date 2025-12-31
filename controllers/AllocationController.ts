import { Request, Response } from "express";
import { AllocationService } from "../services/AllocationService";

export class AllocationController {
  constructor(private service: AllocationService) {}

  allocate = async (_: Request, res: Response) => {
    res.json(await this.service.allocate());
  };
}
