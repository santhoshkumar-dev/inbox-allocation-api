import { Request, Response } from "express";
import { OperatorService } from "../services/OperatorService";

export class OperatorController {
  constructor(private service: OperatorService) {}

  createOperator = async (req: Request, res: Response) => {
    const { id, status } = req.body;
    if (!id) return res.status(400).json({ error: "id required" });
    res.json(await this.service.createOperator(id, status));
  };

  getAllOperators = async (_: Request, res: Response) => {
    res.json(await this.service.getAllOperators());
  };

  getOperator = async (req: Request, res: Response) => {
    const op = await this.service.getOperator(req.params.id);
    if (!op) return res.status(404).json({ error: "Not found" });
    res.json(op);
  };

  updateStatus = async (req: Request, res: Response) => {
    res.json(await this.service.setOperatorStatus(req.params.id, req.body.status));
  };
}
