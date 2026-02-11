import { KitchenStatus } from "../domain/entities/kitchen-job.entity.mts";
import type { KitchenRepository } from "../infrastructure/repositories/kitchen.repository.mts";

export class KitchenUseCase {
  private kitchenRepository: KitchenRepository;

  constructor(kitchenRepository: KitchenRepository) {
    this.kitchenRepository = kitchenRepository;
  }

  async handleOrderConfirmed(event: { orderId: string }): Promise<void> {
    const job = await this.kitchenRepository.createJob(event.orderId);
    await this.kitchenRepository.createOutboxEvent("kitchen.started", {
      orderId: job.orderId,
      jobId: job.id,
    });
  }

  async startCooking(jobId: string, orderId: string): Promise<void> {
    await this.kitchenRepository.updateStatus(jobId, KitchenStatus.COOKING);

    await this.kitchenRepository.createOutboxEvent("kitchen.completed", {
      orderId,
      jobId,
    });
  }

  async complete(jobId: string): Promise<void> {
    await this.kitchenRepository.updateStatus(jobId, KitchenStatus.COMPLETED);
  }

  async failCooking(
    jobId: string,
    orderId: string,
    reason: string,
  ): Promise<void> {
    await this.kitchenRepository.updateStatus(
      jobId,
      KitchenStatus.FAILED,
      reason,
    );

    await this.kitchenRepository.createOutboxEvent("kitchen.failed", {
      jobId,
      orderId,
      reason,
    });
  }
}
