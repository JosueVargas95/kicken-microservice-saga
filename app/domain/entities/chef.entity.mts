import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("chefs")
export class Chef {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar", default: "ACTIVE" })
  status!: "ACTIVE" | "INACTIVE";

  @Column({ type: "timestamptz", default: () => "NOW()" })
  createdAt!: Date;
}
