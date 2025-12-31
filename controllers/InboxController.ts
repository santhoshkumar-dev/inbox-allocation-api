import { Request, Response } from "express";
import { InboxService } from "../services/InboxService";

export class InboxController {
  constructor(private service: InboxService) {}

  createInboxItem = async (req: Request, res: Response) => {
    const { id } = req.body;
    if (!id) return res.status(400).json({ error: "id required" });
    res.json(await this.service.createInboxItem(id));
  };

  getAllInboxItems = async (_: Request, res: Response) => {
    res.json(await this.service.getAllInboxItems());
  };

  getPendingInboxItems = async (_: Request, res: Response) => {
    res.json(await this.service.getPendingInboxItems());
  };

  getInboxItem = async (req: Request, res: Response) => {
    const item = await this.service.getInboxItem(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  };
}
