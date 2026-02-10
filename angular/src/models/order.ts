export class Order {
  constructor(
    public dishes: [
      {
        dishId: string;
        doseType: string;
        name: string;
        price: number;
        quantity: number;
      }
    ],
    public totalPrice: number,
    public payed: boolean,
    public delivered: boolean,
    public date: Date, 
    public restaurantId: string,
  ) {}
}
