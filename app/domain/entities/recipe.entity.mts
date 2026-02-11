import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { RecipeIngredientEntity } from "./recipe-ingredient.entity.mts";

@Entity("recipes")
export class RecipeEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @OneToMany(() => RecipeIngredientEntity, (ri) => ri.recipe)
  ingredients!: RecipeIngredientEntity[];
}
