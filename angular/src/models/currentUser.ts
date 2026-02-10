import { User } from './user';

export class CurrentUser extends User {
  constructor(
    public override name: string,
    public override email: string,
    public override contact: string,
    public override address: string,
    public token: string
  ) {
    super(name, email, contact, address);
  }
}
