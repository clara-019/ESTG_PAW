import { Component, OnInit } from '@angular/core';
import { UserRestService } from '../../rest-services/user-rest.service';
import { User } from '../../../models/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CurrentUser } from '../../../models/currentUser';
import { OrdersRestService } from '../../rest-services/orders-rest.service';
import { Router } from '@angular/router';
import { Order } from '../../../models/order';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  currentUser: CurrentUser = JSON.parse(
    localStorage.getItem('currentUser') || '{}'
  );

  editUser: User = {
    name: '',
    email: '',
    contact: '',
    address: '',
  };

  showEdit: boolean = false;

  orders: Order[] = [];
  deliveredOrders: Order[] = [];
  notDeliveredOrders: Order[] = [];

  constructor(
    private userRest: UserRestService,
    private authService: AuthService,
    private ordersRest: OrdersRestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.editUser = {
      name: this.currentUser.name,
      email: this.currentUser.email,
      contact: this.currentUser.contact,
      address: this.currentUser.address,
    };

    this.ordersRest.getClientOrders().subscribe((orders: Order[]) => {
      this.orders = orders;
      this.deliveredOrders = orders.filter((o) => o.delivered);
      this.notDeliveredOrders = orders.filter((o) => !o.delivered);
    });
  }

  edit() {
    this.showEdit = true;
  }

  cancel() {
    this.showEdit = false;
    this.ngOnInit();
  }

  confirm() {
    this.userRest.updateUser(this.editUser).subscribe((user: User) => {
      this.editUser = user;
      this.showEdit = false;
      const updatedCurrentUser: CurrentUser = {
        ...this.currentUser,
        ...user,
      };
      this.currentUser = updatedCurrentUser;
      this.authService.login(this.currentUser);
    });
  }

  orderAgain(order: Order) {
    this.router.navigate(['/restaurant', order.restaurantId]);
  }
}
