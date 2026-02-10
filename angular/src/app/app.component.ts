import { Component } from '@angular/core';
import { NavBarComponent } from './nav-bar/nav-bar.component'; 
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    imports: [NavBarComponent, RouterOutlet, FormsModule, CommonModule],
    templateUrl: './app.component.html'
})
export class AppComponent {
    ngOnInit() {
        window.addEventListener('beforeunload', () => {
            const currentUser = localStorage.getItem('currentUser');
            if (!currentUser) {
                localStorage.removeItem('deliveryLocation');
            }
        });
    }
}

