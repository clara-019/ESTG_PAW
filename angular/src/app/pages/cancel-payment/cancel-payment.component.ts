import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cancel-payment',
  imports: [],
  templateUrl: './cancel-payment.component.html',
  styleUrl: './cancel-payment.component.css',
})
export class CancelPaymentComponent {
  constructor(private router: Router) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.router.navigate(['']);
    }, 3000);
  }
}
