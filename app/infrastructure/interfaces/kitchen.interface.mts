import type {
  KitchenJobEntity,
  KitchenStatus,
} from "../../domain/entities/kitchen-job.entity.mts";

export interface IKitchenRepository {
  createJob(orderId: string): Promise<{
    id: string;
    orderId: string;
    status: KitchenStatus;
  }>;

  getJobByOrderId(orderId: string): Promise<unknown | null>;

  updateStatus(
    jobId: string,
    status: KitchenStatus,
    reason?: string,
  ): Promise<void>;

  createOutboxEvent(
    type: string,
    payload: Record<string, unknown>,
  ): Promise<void>;

  getPendingJobs: (limit: number) => Promise<KitchenJobEntity[]>;
}
