export class Dish {
  constructor(
    public _id: string,
    public name: string,
    public description: string,
    public prices: {
      individual: number;
      halfDose?: number;
      oneDose?: number;
    },
    public menuId: string,
    public restaurantId: string,
    public image: string,
    public category: string,
    public nutritionalInformation?: {
      calories?: number;
      protein?: number;
      carbohydrates?: number;
      fat?: number;
    }
  ) {}
}
