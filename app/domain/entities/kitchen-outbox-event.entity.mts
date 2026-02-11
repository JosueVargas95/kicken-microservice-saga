import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

export enum OutboxStatus {
  PENDING = "PENDING",
  PUBLISHED = "PUBLISHED",
  FAILED = "FAILED",
}

@Entity("kitchen_outbox_events")
export class KitchenOutboxEvent {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  type!: string;

  @Column("json")
  payload!: Record<string, unknown>;

  @Column({ type: "boolean", default: false })
  sent!: boolean;

  @CreateDateColumn()
  createdAt!: Date;
}
