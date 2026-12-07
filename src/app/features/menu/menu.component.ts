import { Component, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Category, Food } from 'src/app/models/food.model';
import { CartService } from 'src/app/services/cart.service';
import { FoodService } from 'src/app/services/food.service';

type SortValue = 'default' | 'priceAsc' | 'priceDesc' | 'quick' | 'name';

interface SortOption {
  value: SortValue;
  label: string;
}

interface MenuGroup {
  id: number;
  name: string;
  foods: Food[];
}

interface FoodExtras {
  ingredients?: string[];
  calories?: number;
  serves?: string;
}

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {

  /* ---------- data ---------- */
  categories: Category[] = [];
  private allFoods: Food[] = [];

  filteredFoods: Food[] = [];
  groups: MenuGroup[] = [];
  counts: Record<number, number> = {};
  totalCount = 0;

  /* ---------- filter state ---------- */
  searchTerm = '';
  selectedCategory = 0;          // 0 = All items
  sortBy: SortValue = 'default';

  /* ---------- sort dropdown ---------- */
  sortOpen = false;
  readonly sortOptions: SortOption[] = [
    { value: 'default',   label: 'Recommended' },
    { value: 'priceAsc',  label: 'Price: low to high' },
    { value: 'priceDesc', label: 'Price: high to low' },
    { value: 'quick',     label: 'Quickest first' },
    { value: 'name',      label: 'Name: A to Z' }
  ];

  /* ---------- details dialog ---------- */
  detailsVisible = false;
  selectedFood: Food | null = null;

  constructor(
    private cart: CartService,
    private route: ActivatedRoute,
    private foodService: FoodService,
    private messages: MessageService
  ) {}

  /* =========================================
     LIFECYCLE
  ========================================= */

  ngOnInit(): void {
    this.categories = this.foodService.getCategories();

    // Only dishes that can be ordered
    this.allFoods = this.foodService.getFoods().filter(food => food.isAvailable);

    this.totalCount = this.allFoods.length;
    this.counts = this.allFoods.reduce((map, food) => {
      map[food.categoryId] = (map[food.categoryId] || 0) + 1;
      return map;
    }, {} as Record<number, number>);

    // Reads ?search= and ?category= from the home page.
    // Subscribing (not snapshot) keeps it working when the menu
    // is already open and the person searches again from home.
    this.route.queryParamMap.subscribe(params => {
      this.searchTerm = (params.get('search') ?? '').trim();
      this.selectedCategory = Number(params.get('category')) || 0;
      this.applyFilters();
    });
  }

  /* =========================================
     GETTERS USED BY THE TEMPLATE
  ========================================= */

  get sortLabel(): string {
    return this.sortOptions.find(option => option.value === this.sortBy)?.label ?? 'Sort';
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm.trim() || this.selectedCategory !== 0 || this.sortBy !== 'default';
  }

  /** Grouped "real menu" view only when nothing is filtered, searched or sorted */
  get showGroups(): boolean {
    return this.selectedCategory === 0 && !this.searchTerm.trim() && this.sortBy === 'default';
  }

  /**
   * Which side tab to highlight.
   * - no search: the selected tab (All items by default)
   * - search matches a category name ("pizza", "burgers"): that tab
   * - any other search ("chicken"): no tab, because the results span categories
   */
  get activeCategory(): number | null {
    const term = this.searchTerm.trim();
    if (!term) {
      return this.selectedCategory;
    }
    const key = this.categoryKey(term);
    return this.categories.find(c => this.categoryKey(c.name) === key)?.id ?? null;
  }

  /** "Burgers" / "burger" / " BURGER " → "burger" */
  private categoryKey(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/s$/, '');
  }

  get resultsTitle(): string {
    const term = this.searchTerm.trim();
    if (term) {
      return `Results for "${term}"`;
    }
    if (this.selectedCategory !== 0) {
      return this.categories.find(c => c.id === this.selectedCategory)?.name ?? 'Dishes';
    }
    return 'All items';
  }

  /* =========================================
     SEARCH
  ========================================= */

  onSearchChange(): void {
    // Searching looks through the whole menu. If a category tab was still
    // selected (e.g. arriving from home with ?category=), keeping it would
    // combine both filters and usually return "No dishes found".
    if (this.searchTerm.trim()) {
      this.selectedCategory = 0;
    }
    this.applyFilters();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.applyFilters();
  }

  /* =========================================
     CATEGORY + SORT + CLEAR
  ========================================= */

  selectCategory(id: number): void {
    this.selectedCategory = id;
    this.searchTerm = '';          // choosing a tab replaces any search
    this.applyFilters();
  }

  toggleSort(event: Event): void {
    event.stopPropagation();
    this.sortOpen = !this.sortOpen;
  }

  selectSort(value: SortValue): void {
    this.sortBy = value;
    this.sortOpen = false;
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 0;
    this.sortBy = 'default';
    this.sortOpen = false;
    this.applyFilters();
  }

  /** Close the sort menu when tapping anywhere else or pressing Escape */
  @HostListener('document:click')
  @HostListener('document:keydown.escape')
  closeSort(): void {
    this.sortOpen = false;
  }

  /* =========================================
     CORE: BUILD THE LIST
  ========================================= */

  private applyFilters(): void {
    const words = this.tokenize(this.searchTerm);

    let list = this.allFoods.filter(food => {
      // category
      if (this.selectedCategory !== 0 && food.categoryId !== this.selectedCategory) {
        return false;
      }
      // search: every typed word must appear in name, description or category
      if (words.length) {
        const haystack = this.simplify(
          `${food.name} ${food.description ?? ''} ${this.categoryName(food)}`
        );
        return words.every(word => haystack.includes(word));
      }
      return true;
    });

    list = this.sortFoods(list);

    this.filteredFoods = list;
    this.groups = this.buildGroups(list);
  }

  private sortFoods(list: Food[]): Food[] {
    const copy = [...list];
    switch (this.sortBy) {
      case 'priceAsc':
        return copy.sort((a, b) => a.price - b.price);
      case 'priceDesc':
        return copy.sort((a, b) => b.price - a.price);
      case 'quick':
        return copy.sort((a, b) => a.preparationTime - b.preparationTime);
      case 'name':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return copy;
    }
  }

  private buildGroups(list: Food[]): MenuGroup[] {
    return this.categories
      .map(category => ({
        id: category.id,
        name: category.name,
        foods: list.filter(food => food.categoryId === category.id)
      }))
      .filter(group => group.foods.length > 0);
  }

  /* =========================================
     SEARCH HELPERS
  ========================================= */

  /** lowercase, letters/numbers only */
  private simplify(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /** "Burgers " → ["burger"] so plurals still match */
  private tokenize(value: string): string[] {
    return this.simplify(value)
      .split(' ')
      .filter(Boolean)
      .map(word => (word.length > 3 ? word.replace(/s$/, '') : word));
  }

  /* =========================================
     TEMPLATE HELPERS
  ========================================= */

  trackById(_: number, item: { id: unknown }): unknown {
    return item.id;
  }

  categoryName(food: Food): string {
    return this.categories.find(category => category.id === food.categoryId)?.name ?? '';
  }

  /** Optional extra info for the details dialog (ingredients, calories, serves) */
  extras(food: Food): FoodExtras {
    const data = food as Food & FoodExtras;
    return {
      ingredients: data.ingredients,
      calories: data.calories,
      serves: data.serves
    };
  }

  /* =========================================
     ACTIONS
  ========================================= */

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

  showDetails(food: Food): void {
    this.selectedFood = food;
    this.detailsVisible = true;
  }

  /** Tiny vibration on Android phones (ignored elsewhere) */
  private haptic(): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(12);
    }
  }
}