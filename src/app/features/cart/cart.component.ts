import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {

  readonly deliveryFee = 100;
  readonly taxRate = 0.13;

  constructor(
    public cart: CartService,
    private messages: MessageService
  ) {}

  get tax(): number {
    return Math.round(this.cart.subtotal * this.taxRate);
  }

  get total(): number {
    return this.cart.subtotal + this.deliveryFee + this.tax;
  }

  // Total number of units in the cart (used by the header chip)
  get itemCount(): number {
    return this.cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  // Keeps list rendering stable when quantities change
  trackById(_: number, item: { food: { id: number } }): number {
    return item.food.id;
  }

  change(id: number, quantity: number): void {
    this.cart.changeQuantity(id, quantity);
  }

  remove(id: number): void {
    this.cart.remove(id);

    this.messages.add({
      severity: 'info',
      summary: 'Item removed',
      life: 1500
    });
  }

  // Handle broken or unavailable food images
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }
}