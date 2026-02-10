import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Location } from '../../models/location';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  private location = new BehaviorSubject<Location>(
    JSON.parse(localStorage.getItem('deliveryLocation') || '{}') || null
  );
  currentLocation$ = this.location.asObservable();

  saveLocation(location: Location) {
    if (location) {
      localStorage.setItem('deliveryLocation', JSON.stringify(location));
      this.location.next(location);
    }
  }

  removeLocation() {
    localStorage.removeItem('deliveryLocation');
    this.location.next(JSON.parse(localStorage.getItem('deliveryLocation') || '{}') || null);
  }
}
