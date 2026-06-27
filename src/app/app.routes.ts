import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'restaurants', 
        loadComponent: () =>
            import('./features/restaurants/restaurant-list/restaurant-list')
            .then(m=> m.RestaurantList )
    },
    {
        path:'dashboard', 
        loadComponent: () =>
            import('./features/restaurants/restaurant-dashboard/restaurant-dashboard')
            .then(m=> m.RestaurantDashboard )
    },
    { path: '', redirectTo: 'restaurants', pathMatch: 'full' }
];
