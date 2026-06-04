// src/app/store/restaurant/restaurant.model.ts

export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  priceLevel: number;     // 1 (cheap) → 5 (expensive)
  rating: number; 
  isOpen: boolean;        // 0.0 → 5.0
}

export interface RestaurantStateModel {
    list: Restaurant[],
    isLoading: boolean,
    error: string | null
}