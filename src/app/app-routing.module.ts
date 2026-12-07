
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { MenuComponent } from './features/menu/menu.component';
import { CartComponent } from './features/cart/cart.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { OrderConfirmationComponent } from './features/order-confirmation/order-confirmation.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Menuver | Home'
  },
  {
    path: 'menu',
    component: MenuComponent,
    title: 'Menuver | Menu'
  },
  {
    path: 'cart',
    component: CartComponent,
    title: 'Menuver | My cart'
  },
  {
    path: 'checkout',
    component: CheckoutComponent,
    title: 'Menuver | Checkout'
  },
  {
    path: 'order-confirmation/:id',
    component: OrderConfirmationComponent,
    title: 'Menuver | Order Confirmed'
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Menuver | Page Not Found '
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
