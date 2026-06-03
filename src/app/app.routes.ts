import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'', 
        loadComponent: () =>
            import('./features/restaurants/restaurant-list/restaurant-list')
            .then(m=> m.RestaurantList )
    }
];
