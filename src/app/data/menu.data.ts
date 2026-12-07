

import { Category, Food } from '../models/food.model';

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Burgers', icon: 'assets/icons/categories/burger.svg' },
  { id: 2, name: 'Pizza', icon: 'assets/icons/categories/pizza.svg' },
  { id: 3, name: 'Momo', icon: 'assets/icons/categories/momo.svg' },
  { id: 4, name: 'Noodles', icon: 'assets/icons/categories/noodles.svg' },
  { id: 5, name: 'Drinks', icon: 'assets/icons/categories/drinks.svg' },
  { id: 6, name: 'Desserts', icon: 'assets/icons/categories/dessert.svg' }
];

export const FOOD_ITEMS: Food[] = [
  // ================= BURGERS =================
  {
    id: 1,
    name: 'Classic Chicken Burger',
    description: 'Grilled chicken, crisp lettuce, tomato and signature house sauce in a toasted bun.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&auto=format&fit=crop',
    categoryId: 1,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 20,
    isAvailable: true,
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Double Cheese Burger',
    description: 'Two juicy patties layered with cheddar, pickles and rich burger sauce.',
    price: 480,
    image: 'https://images.unsplash.com/photo-1713330801172-03f8d1c0dde7?auto=format&fit=crop&w=900&q=80',
    categoryId: 1,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 22,
    isAvailable: true,
    badge: 'Popular'
  },
  {
    id: 3,
    name: 'Crispy Chicken Burger',
    description: 'Golden crispy chicken fillet, fresh lettuce and creamy mayo.',
    price: 390,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&auto=format&fit=crop',
    categoryId: 1,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 18,
    isAvailable: true
  },
  {
    id: 4,
    name: 'Classic Veggie Burger',
    description: 'A delicious vegetable patty with lettuce, tomato and creamy dressing.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=900&auto=format&fit=crop',
    categoryId: 1,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 15,
    isAvailable: true
  },

  // ================= PIZZA =================
  {
    id: 5,
    name: 'Margherita Pizza',
    description: 'Classic tomato base, mozzarella and fragrant fresh basil.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&auto=format&fit=crop',
    categoryId: 2,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 25,
    isAvailable: true
  },
  {
    id: 6,
    name: 'Farmhouse Pizza',
    description: 'A colourful mix of peppers, onion, olives, mushrooms and cheese.',
    price: 680,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop',
    categoryId: 2,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 28,
    isAvailable: true,
    badge: 'Chef choice'
  },
  {
    id: 7,
    name: 'Chicken Supreme Pizza',
    description: 'Loaded with juicy chicken, mozzarella, peppers and our special pizza sauce.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&auto=format&fit=crop',
    categoryId: 2,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 30,
    isAvailable: true,
    badge: 'Must try'
  },
  {
    id: 8,
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni slices, melted mozzarella and rich tomato sauce.',
    price: 780,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900&auto=format&fit=crop',
    categoryId: 2,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 25,
    isAvailable: true
  },

  // ================= MOMO =================
  {
    id: 9,
    name: 'Chicken Steam Momo',
    description: 'Hand-folded dumplings filled with seasoned chicken, served with tomato achar.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900&auto=format&fit=crop',
    categoryId: 3,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 18,
    isAvailable: true,
    badge: 'Local favourite'
  },
  {
    id: 10,
    name: 'Veg C Momo',
    description: 'Crispy vegetable dumplings tossed in a tangy, spicy sauce.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=900&auto=format&fit=crop',
    categoryId: 3,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 20,
    isAvailable: true
  },
  {
    id: 11,
    name: 'Chicken Jhol Momo',
    description: 'Juicy chicken dumplings served in a warm, flavourful sesame and tomato broth.',
    price: 250,
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=900&auto=format&fit=crop',
    categoryId: 3,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 20,
    isAvailable: true,
    badge: 'Local favourite'
  },
  {
    id: 12,
    name: 'Kothey Momo',
    description: 'Pan-fried dumplings with a crispy base and juicy chicken filling.',
    price: 230,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900&auto=format&fit=crop',
    categoryId: 3,
    isVegetarian: false,
    isPopular: false,
    preparationTime: 22,
    isAvailable: true
  },

  // ================= NOODLES =================
  {
    id: 13,
    name: 'Chicken Chowmein',
    description: 'Wok-tossed noodles with chicken, seasonal vegetables and Nepali spices.',
    price: 260,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900&auto=format&fit=crop',
    categoryId: 4,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 15,
    isAvailable: true
  },
  {
    id: 14,
    name: 'Veg Hakka Noodles',
    description: 'Stir-fried noodles with crunchy vegetables and light soy seasoning.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&auto=format&fit=crop',
    categoryId: 4,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 15,
    isAvailable: true
  },
  {
    id: 15,
    name: 'Chicken Schezwan Noodles',
    description: 'Spicy noodles tossed with chicken, fresh vegetables and bold Schezwan sauce.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=900&auto=format&fit=crop',
    categoryId: 4,
    isVegetarian: false,
    isPopular: true,
    preparationTime: 18,
    isAvailable: true,
    badge: 'Spicy favourite'
  },
  {
    id: 16,
    name: 'Garlic Butter Noodles',
    description: 'Delicate noodles tossed in aromatic garlic butter and herbs.',
    price: 250,
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=900&auto=format&fit=crop',
    categoryId: 4,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 15,
    isAvailable: true
  },

  // ================= DRINKS =================
  {
    id: 17,
    name: 'Fresh Lemonade',
    description: 'Refreshing ice-cold lemon water with fresh lime and mint.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1653542772393-71ffa417b1c4?auto=format&fit=crop&fm=jpg&q=80&w=900',
    categoryId: 5,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 5,
    isAvailable: true
  },
  {
    id: 18,
    name: 'Iced Latte',
    description: 'Smooth espresso blended with chilled milk and served over ice.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&auto=format&fit=crop',
    categoryId: 5,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 5,
    isAvailable: true,
    badge: 'Cafe favourite'
  },
  {
    id: 19,
    name: 'Chocolate Milkshake',
    description: 'Thick and creamy chocolate milkshake topped with chocolate drizzle.',
    price: 250,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&auto=format&fit=crop',
    categoryId: 5,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 7,
    isAvailable: true
  },
  {
    id: 20,
    name: 'Strawberry Smoothie',
    description: 'A refreshing blend of strawberries, yoghurt and chilled milk.',
    price: 230,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=900&auto=format&fit=crop',
    categoryId: 5,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 7,
    isAvailable: true
  },
  {
    id: 21,
    name: 'Mango Smoothie',
    description: 'Sweet mango blended into a creamy and refreshing tropical drink.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=900&auto=format&fit=crop',
    categoryId: 5,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 7,
    isAvailable: true
  },
  {
    id: 22,
    name: 'Cold Coffee',
    description: 'Rich chilled coffee blended with milk and a touch of sweetness.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&auto=format&fit=crop',
    categoryId: 5,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 5,
    isAvailable: true
  },
  {
    id: 23,
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed oranges served chilled with natural sweetness.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=900&auto=format&fit=crop',
    categoryId: 5,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 5,
    isAvailable: true
  },

  // ================= DESSERTS =================
  {
    id: 24,
    name: 'Chocolate Brownie',
    description: 'A rich, fudgy chocolate brownie with a soft centre.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&auto=format&fit=crop',
    categoryId: 6,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 8,
    isAvailable: true
  },
  {
    id: 25,
    name: 'New York Cheesecake',
    description: 'Creamy baked cheesecake on a buttery biscuit crust.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&auto=format&fit=crop',
    categoryId: 6,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 5,
    isAvailable: true,
    badge: 'Bestseller'
  },
  {
    id: 26,
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a delicious molten chocolate centre.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=900&auto=format&fit=crop',
    categoryId: 6,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 12,
    isAvailable: true,
    badge: 'Must try'
  },
  {
    id: 27,
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee-soaked sponge and creamy mascarpone.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&auto=format&fit=crop',
    categoryId: 6,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 5,
    isAvailable: true
  },
  {
    id: 28,
    name: 'Chocolate Waffles',
    description: 'Golden waffles topped with chocolate sauce and fresh cream.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900&auto=format&fit=crop',
    categoryId: 6,
    isVegetarian: true,
    isPopular: true,
    preparationTime: 12,
    isAvailable: true
  },
  {
    id: 29,
    name: 'Strawberry Ice Cream',
    description: 'Creamy strawberry ice cream served with a sweet berry topping.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=900&auto=format&fit=crop',
    categoryId: 6,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 3,
    isAvailable: true
  },
  {
    id: 30,
    name: 'Red Velvet Cake',
    description: 'Soft red velvet sponge layered with smooth cream cheese frosting.',
    price: 300,
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900&auto=format&fit=crop',
    categoryId: 6,
    isVegetarian: true,
    isPopular: false,
    preparationTime: 5,
    isAvailable: true
  }
];
