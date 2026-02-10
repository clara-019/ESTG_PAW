import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { SearchComponent } from './pages/search/search.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { RestaurantComponent } from './pages/restaurant/restaurant.component';
import { SuccessPaymentComponent } from './pages/success-payment/success-payment.component';
import { CancelPaymentComponent } from './pages/cancel-payment/cancel-payment.component';
import { AuthGuard } from './guard/auth.guard';
import { GuestGuard } from './guard/guest.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent, canActivate: [GuestGuard] },
  { path: 'search', component: SearchComponent },
  { path: 'register', component: RegisterComponent, canActivate: [GuestGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'restaurant/:id', component: RestaurantComponent },
  { path: 'success', component: SuccessPaymentComponent },
  { path: 'cancel', component: CancelPaymentComponent },
];
