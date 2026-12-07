import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Food } from '../models/food.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'menuver-cart';
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.storage.get<CartItem[]>(this.storageKey, []));
  readonly items$ = this.itemsSubject.asObservable();

  constructor(private storage: StorageService) {}

  get items(): CartItem[] { return this.itemsSubject.value; }
  get count(): number { return this.items.reduce((sum, item) => sum + item.quantity, 0); }
  get subtotal(): number { return this.items.reduce((sum, item) => sum + item.food.price * item.quantity, 0); }

  add(food: Food): void {
    const current = [...this.items];
    const existing = current.find(item => item.food.id === food.id);
    if (existing) existing.quantity += 1;
    else current.push({ food, quantity: 1 });
    this.update(current);
  }

  changeQuantity(foodId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(foodId);
      return;
    }
    this.update(this.items.map(item => item.food.id === foodId ? { ...item, quantity } : item));
  }

  remove(foodId: number): void {
    this.update(this.items.filter(item => item.food.id !== foodId));
  }

  clear(): void { this.update([]); }

  private update(items: CartItem[]): void {
    this.itemsSubject.next(items);
    this.storage.set(this.storageKey, items);
  }
}
