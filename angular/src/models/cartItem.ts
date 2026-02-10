import { Dish } from './dish';
import { DoseType } from './doseTypeEnum';

export class CartItem {
  constructor(
    public dish: Dish,
    public doseType: DoseType,
    public quantity: number = 1
  ) {}

  getTotalPrice(): number {
    const price = this.dish.prices[this.doseType];
    return price !== undefined && price !== null ? price * this.quantity : 0;
  }
}
