import { Component } from '@angular/core';
import { CartService } from '../../../services/cart.service';
@Component({ selector: 'app-bottom-nav', templateUrl: './bottom-nav.component.html', styleUrls: ['./bottom-nav.component.scss'] })
export class BottomNavComponent { constructor(public cart: CartService) {} }
