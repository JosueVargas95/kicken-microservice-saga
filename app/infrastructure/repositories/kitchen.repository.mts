import { In, Repository } from "typeorm";
import {
  KitchenJobEntity,
  KitchenStatus,
} from "../../domain/entities/kitchen-job.entity.mts";
import { KitchenOutboxEvent } from "../../domain/entities/kitchen-outbox-event.entity.mts";
import type { IKitchenRepository } from "../interfaces/kitchen.interface.mts";
import type { RecipeEntity } from "../../domain/entities/recipe.entity.mts";
import type { RecipeIngredientEntity } from "../../domain/entities/recipe-ingredient.entity.mts";

export class KitchenRepository implements IKitchenRepository {
  private kitchenEntity: Repository<KitchenJobEntity>;
  private outboxRepository: Repository<KitchenOutboxEvent>;
  private recipeRepositorio: Repository<RecipeEntity>;
  private ingredientRepositorio: Repository<RecipeIngredientEntity>;

  constructor(
    kitchenEntity: Repository<KitchenJobEntity>,
    outboxRepository: Repository<KitchenOutboxEvent>,
    recipeRepositorio: Repository<RecipeEntity>,
    ingredientRepositorio: Repository<RecipeIngredientEntity>,
  ) {
    this.kitchenEntity = kitchenEntity;
    this.outboxRepository = outboxRepository;
    this.recipeRepositorio = recipeRepositorio;
    this.ingredientRepositorio = ingredientRepositorio;
  }

  async createJob(orderId: string) {
    const job = this.kitchenEntity.create({
      orderId,
      status: KitchenStatus.PENDING,
      startedAt: Date.now().toString(),
    });

    return await this.kitchenEntity.save(job);
  }

  async getJobByOrderId(orderId: string) {
    return await this.kitchenEntity.findOne({ where: { orderId } });
  }

  async updateStatus(jobId: string, status: KitchenStatus, reason?: string) {
    const job = await this.kitchenEntity.findOne({ where: { id: jobId } });
    if (!job) throw new Error("Kitchen job not found");

    job.status = status;

    if (status === KitchenStatus.COOKING) job.startedAt = new Date();
    if (status === KitchenStatus.COMPLETED) job.finishedAt = new Date();
    if (status === KitchenStatus.FAILED) {
      job.failedAt = new Date();
      job.failReason = reason ?? "Unknown failure";
    }

    await this.kitchenEntity.save(job);
  }

  async getRandomRecipes(quantity: number) {
    const recipes = await this.recipeRepositorio
      .createQueryBuilder("r")
      .orderBy("RANDOM()", "ASC")
      .limit(quantity)
      .getMany();

    return recipes;
  }

  async getIngredientsForRecipes(recipeIds: string[]) {
    return await this.ingredientRepositorio
      .createQueryBuilder("ing")
      .where("ing.recipe_id IN (:...ids)", { ids: recipeIds })
      .getMany();
  }

  async createOutboxEvent(type: string, payload: Record<string, unknown>) {
    const event = this.outboxRepository.create({ type, payload, sent: false });
    await this.outboxRepository.save(event);
  }

  async getPendingJobs(limit: number) {
    return await this.kitchenEntity.find({
      where: { status: KitchenStatus.PENDING },
      take: limit,
      order: { createdAt: "ASC" },
    });
  }

  async getPendingOutboxEvents(limit: number) {
    return await this.outboxRepository.find({
      where: { sent: false },
      order: { createdAt: "ASC" },
      take: limit,
    });
  }

  async markOutboxEventSent(id: string) {
    console.log("Sent");

    await this.outboxRepository.update(
      { id },
      { sent: true, createdAt: new Date() },
    );
  }
}
