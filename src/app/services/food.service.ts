import { Injectable } from '@angular/core';
import { Category, Food } from '../models/food.model';
import { CATEGORIES, FOOD_ITEMS } from '../data/menu.data';

@Injectable({ providedIn: 'root' })
export class FoodService {
  getFoods(): Food[] { return FOOD_ITEMS.filter(food => food.isAvailable); }
  getCategories(): Category[] { return CATEGORIES; }
  getFoodById(id: number): Food | undefined { return FOOD_ITEMS.find(food => food.id === id); }
}
