import { Component, EventEmitter, HostBinding, Input, OnDestroy, Output } from '@angular/core';
import { Food } from '../../../models/food.model';

/** Optional extra details. Add any of these to a food in menu.data.ts and they appear on the wide card. */
export interface FoodExtras {
  ingredients?: string[];
  calories?: number;
  serves?: string;
}

@Component({
  selector: 'app-food-card',
  templateUrl: './food-card.component.html',
  styleUrls: ['./food-card.component.scss']
})
export class FoodCardComponent implements OnDestroy {
  @Input() food!: Food;

  /** Category label shown as a tag (pass '' to hide it) */
  @Input() categoryName = '';

  /** Wide horizontal card (use when a group has just one dish) */
  @Input() @HostBinding('class.wide') wide = false;

  @Output() add = new EventEmitter<Food>();
  @Output() details = new EventEmitter<Food>();

  added = false;
  private timer?: ReturnType<typeof setTimeout>;

  get extras(): FoodExtras {
    return this.food as unknown as FoodExtras;
  }

  onAdd(): void {
    this.add.emit(this.food);
    this.added = true;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => (this.added = false), 1200);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}