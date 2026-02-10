import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthRestService } from '../../rest-services/auth-rest.service';
import { CurrentUser } from '../../../models/currentUser';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  name: string = '';
  email: string = '';
  contact: string = '';
  address: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private authRest: AuthRestService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {}

  register() {
    this.authRest
      .register(
        this.name,
        this.email,
        this.contact,
        this.address,
        this.password
      )
      .subscribe((user: CurrentUser) => {
        console.log(user);
        if (user && user.token) {
          this.authService.login(user);
          this.router.navigate(['/profile']);
        } else {
          alert('Erro no registo!');
        }
      });
  }
}
