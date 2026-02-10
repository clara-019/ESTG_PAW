import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthRestService } from '../../rest-services/auth-rest.service';
import { AuthService } from '../../services/auth.service';
import { CurrentUser } from '../../../models/currentUser';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private authRest: AuthRestService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {}

  logIn() {
    this.authRest.login(this.email, this.password).subscribe({
      next: (user: CurrentUser) => {
        if (user && user.token) {
          this.authService.login(user);
          this.router.navigate(['/profile']);
        } else {
          alert('Erro no login!');
        }
      },
      error: (err) => {
        if (err.status === 403 && err.error.redirect) {
          window.location.href = err.error.redirect;
        } else {
          this.snackBar.open(
            'Invalid credentials. Please, try again',
            'Close',
            {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top',
              panelClass: ['error-snackbar'],
            }
          );
        }
      },
    });
  }
}
