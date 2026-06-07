import { Inject, Injectable } from "@angular/core"
import { createSelector, Selector } from "@ngxs/store"
import { Restaurant } from "./restaurant.model"
import { RestaurantState } from "./restaurants.state"

@Injectable({ providedIn: 'root' })
export class RestaurantQueries {

    // ─────── Dynamic selector — per-argument memoisation ───────

    /**
     * Returns a freshly-constructed selector for the given cuisine.
     * Each unique cuisine string gets its own independently-cached selector.
     */
    byCuisine(cuisine: string) {
        return createSelector(
            [RestaurantState.list],
            (list: Restaurant[]) => list.filter(r => r.cuisine === cuisine)
        );
    }

    /**
 * Restaurants priced within a given range.
 * Demonstrates createSelector with multiple parameters.
 */
    byPriceRange(min: number, max: number) {
        return createSelector(
            [RestaurantState.list],
            (list: Restaurant[]) =>
                list.filter(r => r.priceLevel >= min && r.priceLevel <= max)
        );
    }

}