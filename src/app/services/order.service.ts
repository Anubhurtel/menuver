import { Injectable } from '@angular/core';
import { Order } from '../models/food.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly key = 'menuver-orders';
  constructor(private storage: StorageService) {}

  place(order: Order): void {
    const orders = this.storage.get<Order[]>(this.key, []);
    this.storage.set(this.key, [order, ...orders]);
  }

  getById(id: string): Order | undefined {
    return this.storage.get<Order[]>(this.key, []).find(order => order.id === id);
  }
}
