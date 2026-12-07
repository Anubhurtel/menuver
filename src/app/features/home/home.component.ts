import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { interval, Subscription } from 'rxjs';
import { Category, Food } from 'src/app/models/food.model';
import { CartService } from 'src/app/services/cart.service';
import { FoodService } from 'src/app/services/food.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  categories: Category[] = [];

  /** The 4 dishes currently shown in "Popular right now" */
  popularFoods: Food[] = [];

  /** One flag per card slot: true while that single card is fading to swap its dish */
  popularFading: boolean[] = [];

  /** How many dishes are visible at once, and how often they change */
  private readonly visibleCount = 4;
  private readonly rotateEveryMs = 8000;

  /** Must be >= the CSS transition time on .popular-grid app-food-card (.4s) */
  private readonly fadeMs = 400;

  /** Gap between one card swapping and the next, so the others stay visible */
  private readonly staggerMs = 450;

  private pool: Food[] = [];
  private startIndex = 0;
  private paused = false;
  private timer?: Subscription;
  private swapTimeouts: ReturnType<typeof setTimeout>[] = [];
  private rotating = false;

  constructor(
    private cart: CartService,
    private router: Router,
    private foodService: FoodService,
    private messages: MessageService
  ) {}

  ngOnInit(): void {
    this.categories = this.foodService.getCategories();

    const available = this.foodService.getFoods().filter(food => food.isAvailable);
    const popular = available.filter(food => food.isPopular);

    // If there are only a few popular dishes, rotate through the whole menu
    // so every item still gets a turn on the home page.
    this.pool = this.shuffle(popular.length > this.visibleCount ? popular : available);

    this.showCurrent();

    if (this.pool.length > this.visibleCount) {
      this.timer = interval(this.rotateEveryMs).subscribe(() => {
        if (!this.paused) {
          this.rotatePopular();
        }
      });
    }
  }

  ngOnDestroy(): void {
    this.timer?.unsubscribe();
    this.swapTimeouts.forEach(clearTimeout);
  }

  /* =========================================
     POPULAR ROTATION
  ========================================= */

  /** Pause while the person is hovering or touching the grid */
  pausePopular(): void {
    this.paused = true;
  }

  resumePopular(): void {
    this.paused = false;
  }

  /**
   * Swap the cards ONE AT A TIME (left to right). Each card dims, changes its dish,
   * then brightens again, while the other cards stay fully visible: no blank grid.
   */
  private rotatePopular(): void {
    if (this.rotating) {
      return; // don't overlap rotations
    }
    this.rotating = true;

    this.startIndex = (this.startIndex + this.visibleCount) % this.pool.length;
    const next = this.nextFoods();

    next.forEach((food, i) => {
      // 1) dim this card
      this.swapTimeouts.push(setTimeout(() => {
        this.popularFading[i] = true;
      }, i * this.staggerMs));

      // 2) swap its dish while dimmed, then bring it back
      this.swapTimeouts.push(setTimeout(() => {
        this.popularFoods = this.popularFoods.map((current, idx) => (idx === i ? food : current));
        this.popularFading[i] = false;

        if (i === next.length - 1) {
          this.rotating = false;
          this.swapTimeouts = [];
        }
      }, i * this.staggerMs + this.fadeMs));
    });
  }

  /** trackBy index: each slot keeps its DOM element, so only its content cross-fades */
  trackByIndex(index: number): number {
    return index;
  }

  /** Takes 4 dishes from the pool, wrapping around the end of the list */
  private nextFoods(): Food[] {
    const count = Math.min(this.visibleCount, this.pool.length);
    return Array.from(
      { length: count },
      (_, i) => this.pool[(this.startIndex + i) % this.pool.length]
    );
  }

  private showCurrent(): void {
    this.popularFoods = this.nextFoods();
    this.popularFading = this.popularFoods.map(() => false);
  }

  private shuffle<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* =========================================
     EXISTING HOME LOGIC (unchanged)
  ========================================= */

  /** Stops Angular re-creating the cards/tiles when the lists refresh */
  trackById(_: number, item: { id: unknown }): unknown {
    return item.id;
  }

  /** Label for the category tag on each food card */
  categoryName(food: Food): string {
    return this.categories.find(category => category.id === food.categoryId)?.name ?? '';
  }

  searchMenu(value: string): void {
    const searchValue = value.trim();

    // Typing a category name (e.g. "pizza") opens that category, so its tab is active
    const category = this.findCategory(searchValue);

    this.router.navigate(['/menu'], {
      queryParams: category
        ? { category: category.id }
        : searchValue ? { search: searchValue } : {}
    });
  }

  chooseCategory(category: Category): void {
    this.router.navigate(['/menu'], { queryParams: { category: category.id } });
  }

  addToCart(food: Food): void {
    this.cart.add(food);
    this.haptic();
    this.messages.add({
      severity: 'success',
      summary: 'Added to cart',
      detail: food.name,
      life: 1800
    });
  }

  /** Tapping a card goes to the menu page, on that dish's category (no pop-up) */
  openDetails(food: Food): void {
    this.router.navigate(['/menu'], { queryParams: { category: food.categoryId } });
  }

  /** Exact category match, ignoring case, spaces, punctuation and a trailing "s" (burger = Burgers) */
  private findCategory(term: string): Category | undefined {
    const key = this.simplify(term);
    return key ? this.categories.find(category => this.simplify(category.name) === key) : undefined;
  }

  private simplify(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/s$/, '');
  }

  /** Tiny vibration on Android phones, like a native app (ignored elsewhere) */
  private haptic(): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(12);
    }
  }
}