import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DoseType } from '../../models/doseTypeEnum';

@Component({
  selector: 'app-add-to-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-to-cart.component.html',
  styleUrl: './add-to-cart.component.css',
  standalone: true,
})
export class AddToCartComponent {
  @Input() dish: any;
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<{
    dish: any;
    doseType: string;
    quantity: number;
  }>();
  doseTypes = DoseType;
  selectedDose: string = '';
  quantity: number = 1;

  getAvailableDoses(): string[] {
    const doses: string[] = [DoseType.Individual];
    if (
      this.dish?.prices?.halfDose !== undefined &&
      this.dish?.prices?.halfDose !== null
    ) {
      doses.push(DoseType.HalfDose);
    }
    if (
      this.dish?.prices?.oneDose !== undefined &&
      this.dish?.prices?.oneDose !== null
    ) {
      doses.push(DoseType.OneDose);
    }
    return doses;
  }

  onAdd() {
    if (this.selectedDose && this.quantity > 0) {
      this.add.emit({
        dish: this.dish,
        doseType: this.selectedDose,
        quantity: this.quantity,
      });
      this.close.emit();
    }
  }
}
