import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Order } from '../../models/food.model';
import { OrderService } from '../../services/order.service';

@Component({ selector: 'app-order-confirmation', templateUrl: './order-confirmation.component.html', styleUrls: ['./order-confirmation.component.scss'] })
export class OrderConfirmationComponent implements OnInit {
  order?: Order;
  constructor(private route: ActivatedRoute, private orders: OrderService) {}
  copyOrder(id: string): void { if (navigator.clipboard) navigator.clipboard.writeText(id); }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.order = this.orders.getById(id);
  }
}
