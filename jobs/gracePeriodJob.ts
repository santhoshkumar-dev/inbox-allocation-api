import { AllocationService } from "../services/AllocationService";

export class GracePeriodJob {
  constructor(private service: AllocationService, private interval = 10000) {}

  start() {
    console.log("Starting Grace Period Job...");
    setInterval(() => this.service.processGracePeriod(), this.interval);
  }
}
