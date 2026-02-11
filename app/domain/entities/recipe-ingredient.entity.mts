import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { RecipeEntity } from "./recipe.entity.mts";

@Entity("recipe_ingredients")
export class RecipeIngredientEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => RecipeEntity, (recipe) => recipe.ingredients, {
    onDelete: "CASCADE",
  })
  recipe!: RecipeEntity;

  @Column({ name: "recipe_id", type: "varchar" })
  recipeId!: string;

  @Column({ type: "varchar" })
  ingredient!: string;

  @Column({ type: "int" })
  quantity!: number;
}
