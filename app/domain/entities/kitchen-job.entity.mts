import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

export enum KitchenStatus {
  PENDING = "PENDING",
  COOKING = "COOKING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
}

@Entity({ name: "kitchen_job_entity" })
export class KitchenJobEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  orderId!: string;

  @Column({
    type: "enum",
    enum: KitchenStatus,
    default: KitchenStatus.PENDING,
  })
  status!: KitchenStatus;

  @Column({ type: "timestamp", nullable: true })
  startedAt!: Date | null;

  @Column({ type: "timestamp", nullable: true })
  finishedAt!: Date | null;

  @Column({ type: "timestamp", nullable: true })
  failedAt!: Date | null;

  @Column({ type: "text", nullable: true })
  failReason!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
