// import { NgModule, isDevMode } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { ServiceWorkerModule } from '@angular/service-worker';
// import { InputTextModule } from 'primeng/inputtext';
// import { InputTextareaModule } from 'primeng/inputtextarea';
// import { DialogModule } from 'primeng/dialog';
// import { ToastModule } from 'primeng/toast';
// import { AppRoutingModule } from './app-routing.module';
// import { AppComponent } from './app.component';
// import { HeaderComponent } from './shared/components/header/header.component';
// import { FooterComponent } from './shared/components/footer/footer.component';
// import { BottomNavComponent } from './shared/components/bottom-nav/bottom-nav.component';
// import { FoodCardComponent } from './shared/components/food-card/food-card.component';
// import { HomeComponent } from './features/home/home.component';
// import { MenuComponent } from './features/menu/menu.component';
// import { CartComponent } from './features/cart/cart.component';
// import { CheckoutComponent } from './features/checkout/checkout.component';
// import { OrderConfirmationComponent } from './features/order-confirmation/order-confirmation.component';
// import { MessageService } from 'primeng/api';
// import { ProgressSpinnerModule } from 'primeng/progressspinner';
// import { NotFoundComponent } from './features/not-found/not-found.component';

// @NgModule({
//   declarations: [
//     AppComponent, HeaderComponent, FooterComponent, BottomNavComponent, FoodCardComponent,
//     HomeComponent, MenuComponent, CartComponent, CheckoutComponent, OrderConfirmationComponent, NotFoundComponent
//   ],
//   imports: [
//     BrowserModule, BrowserAnimationsModule, FormsModule, ReactiveFormsModule,
//     AppRoutingModule, InputTextModule, InputTextareaModule, DialogModule, ToastModule, ProgressSpinnerModule,
//     ServiceWorkerModule.register('ngsw-worker.js', { enabled: !isDevMode(), registrationStrategy: 'registerWhenStable:30000' })
//   ],
//   providers: [MessageService],
//   bootstrap: [AppComponent]
// })
// export class AppModule {}
import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ServiceWorkerModule } from '@angular/service-worker';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MenubarModule } from 'primeng/menubar';
import { MessageModule } from 'primeng/message';
import { BadgeModule } from 'primeng/badge';
import { TooltipModule } from 'primeng/tooltip';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { MessageService } from 'primeng/api';
import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { BottomNavComponent } from './shared/components/bottom-nav/bottom-nav.component';
import { FoodCardComponent } from './shared/components/food-card/food-card.component';
import { HomeComponent } from './features/home/home.component';
import { MenuComponent } from './features/menu/menu.component';
import { CartComponent } from './features/cart/cart.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { OrderConfirmationComponent } from './features/order-confirmation/order-confirmation.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { AppRoutingModule } from './app-routing.module';
// ...your component imports stay the same

@NgModule({
  declarations: [
    AppComponent, HeaderComponent, FooterComponent, BottomNavComponent, FoodCardComponent,
    HomeComponent, MenuComponent, CartComponent, CheckoutComponent, OrderConfirmationComponent, NotFoundComponent
  ],
  imports: [
    BrowserModule, BrowserAnimationsModule, FormsModule, ReactiveFormsModule,
    AppRoutingModule, InputTextModule, InputTextareaModule, DialogModule, ToastModule, ProgressSpinnerModule,
    MenubarModule, MessageModule, BadgeModule, TooltipModule, ButtonModule, RippleModule,
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: !isDevMode(), registrationStrategy: 'registerWhenStable:30000' })
  ],
  providers: [MessageService],
  bootstrap: [AppComponent]
})
export class AppModule {}