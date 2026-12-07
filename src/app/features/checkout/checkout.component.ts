import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { FulfillmentType, Order } from '../../models/food.model';
import { MessageService } from 'primeng/api';

@Component({ selector: 'app-checkout', templateUrl: './checkout.component.html', styleUrls: ['./checkout.component.scss'] })
export class CheckoutComponent {
  fulfillment: FulfillmentType = 'delivery';
  readonly deliveryFee = 100;
  readonly taxRate = 0.13;
  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{7,15}$/)]],
    email: ['', [Validators.required, Validators.email]],
    address: [''],
    instructions: ['']
  });

  constructor(private fb: FormBuilder, public cart: CartService, private orders: OrderService, private router: Router, private messages: MessageService) {
    if (!this.cart.items.length) this.router.navigate(['/menu']);
    this.updateAddressValidation();
  }

  get subtotal(): number { return this.cart.subtotal; }
  get delivery(): number { return this.fulfillment === 'delivery' ? this.deliveryFee : 0; }
  get tax(): number { return Math.round(this.subtotal * this.taxRate); }
  get total(): number { return this.subtotal + this.delivery + this.tax; }

  setFulfillment(type: FulfillmentType): void {
    this.fulfillment = type;
    this.updateAddressValidation();
  }

  private updateAddressValidation(): void {
    const address = this.form.get('address');
    if (!address) return;
    if (this.fulfillment === 'delivery') address.setValidators([Validators.required, Validators.minLength(8)]);
    else address.clearValidators();
    address.updateValueAndValidity();
  }

  placeOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.messages.add({ severity: 'warn', summary: 'Check your details', detail: 'Please complete all required fields.' });
      return;
    }
    if (!this.cart.items.length) return;
    const raw = this.form.getRawValue();
    const id = 'MV' + Date.now().toString().slice(-8);
    const order: Order = {
      id,
      customer: {
        fullName: raw.fullName || '',
        phone: raw.phone || '',
        email: raw.email || '',
        address: this.fulfillment === 'delivery' ? raw.address || '' : undefined,
        instructions: raw.instructions || ''
      },
      fulfillmentType: this.fulfillment,
      paymentMethod: 'cash',
      items: this.cart.items.map(item => ({ ...item })),
      subtotal: this.subtotal,
      deliveryFee: this.delivery,
      tax: this.tax,
      total: this.total,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };
    this.orders.place(order);
    this.cart.clear();
    this.router.navigate(['/order-confirmation', id]);
  }

  isInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
