import { Component, DoCheck, HostListener, OnDestroy, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, DoCheck, OnDestroy {
  scrolled = false;
  bump = false;
  isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
  isMobile = this.checkMobile();

  /* Opening hours (24h clock). Change these to the restaurant's real hours. */
  readonly openHour = 10;
  readonly closeHour = 22;
  isOpen = true;
  statusDetail = '';

  /* Top bar contact details: replace with the restaurant's real ones */
  readonly contact = {
    phone: '+977-9800000000',
    email: 'hello@menuver.com',
    address: 'Kathmandu, Nepal'
  };

  /* PrimeNG Menubar items (desktop nav) */
  readonly navItems: MenuItem[] = [
    { label: 'Home', routerLink: '/', routerLinkActiveOptions: { exact: true } },
    { label: 'Menu', routerLink: '/menu' },
    { label: 'My cart', routerLink: '/cart' }
  ];

  /* Compact styling for PrimeNG p-badge */
  readonly badgeStyle = {
    'min-width': '19px',
    height: '19px',
    'line-height': '19px',
    'font-size': '10px',
    'font-weight': '700',
    padding: '0 4px'
  };

  private lastCount: number;
  private bumpTimer?: ReturnType<typeof setTimeout>;
  private statusTimer?: ReturnType<typeof setInterval>;

  constructor(public cart: CartService) {
    this.lastCount = cart.count;
  }

  ngOnInit(): void {
    this.updateStatus();
    this.statusTimer = setInterval(() => this.updateStatus(), 60_000);
  }

  /* Bounce the cart button whenever an item is added */
  ngDoCheck(): void {
    const count = this.cart.count;
    if (count !== this.lastCount) {
      if (count > this.lastCount) {
        this.bump = true;
        clearTimeout(this.bumpTimer);
        this.bumpTimer = setTimeout(() => (this.bump = false), 450);
      }
      this.lastCount = count;
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.bumpTimer);
    clearInterval(this.statusTimer);
  }

  /* Shadow once the page is scrolled */
  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = (window.scrollY || 0) > 8;
  }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = this.checkMobile();
  }

  /* PWA: connectivity state */
  @HostListener('window:online')
  onOnline(): void { this.isOnline = true; }

  @HostListener('window:offline')
  onOffline(): void { this.isOnline = false; }

  /* Light haptic feedback on supported devices (ignored on iOS Safari) */
  tap(): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(8);
    }
  }

  private updateStatus(): void {
    const hour = new Date().getHours();
    this.isOpen = hour >= this.openHour && hour < this.closeHour;
    this.statusDetail = this.isOpen
      ? `Open until ${this.formatHour(this.closeHour)}`
      : `Opens at ${this.formatHour(this.openHour)}`;
  }

  private formatHour(h: number): string {
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12} ${suffix}`;
  }

  private checkMobile(): boolean {
    return typeof window !== 'undefined' && window.innerWidth <= 640;
  }
}