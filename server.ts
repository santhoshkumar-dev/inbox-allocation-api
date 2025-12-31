import express from "express";
import dotenv from "dotenv";
import { connectDatabase } from "./config/database";
import { InboxRepository } from "./repositories/InboxRepository";
import { OperatorRepository } from "./repositories/OperatorRepository";
import { InboxService } from "./services/InboxService";
import { OperatorService } from "./services/OperatorService";
import { AllocationService } from "./services/AllocationService";
import { InboxController } from "./controllers/InboxController";
import { OperatorController } from "./controllers/OperatorController";
import { AllocationController } from "./controllers/AllocationController";
import { createInboxRoutes } from "./routes/inbox.routes";
import { createOperatorRoutes } from "./routes/operator.routes";
import { createAllocationRoutes } from "./routes/allocation.routes";
import { GracePeriodJob } from "./jobs/gracePeriodJob";

dotenv.config();
const app = express();
app.use(express.json());

const inboxRepo = new InboxRepository();
const operatorRepo = new OperatorRepository();
const inboxService = new InboxService(inboxRepo);
const operatorService = new OperatorService(operatorRepo);
const allocationService = new AllocationService(
  inboxService,
  operatorService,
  inboxRepo,
  operatorRepo
);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).send("OK");
});
app.use("/api/inbox", createInboxRoutes(new InboxController(inboxService)));
app.use(
  "/api/operators",
  createOperatorRoutes(new OperatorController(operatorService))
);
app.use(
  "/api/allocation",
  createAllocationRoutes(new AllocationController(allocationService))
);

connectDatabase(process.env.MONGO_URI || "mongodb://localhost:27017/inbox");

new GracePeriodJob(allocationService).start();

app.listen(3000, () => console.log("Server running"));
