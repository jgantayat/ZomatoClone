import { RestaurantActions } from './restaurants.actions';
import { RestaurantService } from '../../core/services/restaurant';
import { inject, Injectable } from '@angular/core';
import { State, Action, StateContext, Selector, createSelector } from '@ngxs/store';
import { catchError, of, tap, throwError } from 'rxjs';
import { Restaurant } from './restaurant.model';

export interface RestaurantStateModel {
    list: Restaurant[],
    selected: Restaurant | null
    isLoading: boolean,
    error: string | null
}

@State<RestaurantStateModel>({
    name: 'restaurant',
    defaults: {
        list: [],
        selected: null,
        isLoading: false,
        error: null
    }
})

@Injectable()
export class RestaurantState {

    private RestaurantService = inject(RestaurantService);

    /** Raw list of all restaurants. */
    @Selector()
    static list(state: RestaurantStateModel): Restaurant[] {
        return state.list;
    }

    /** Is a fetch currently in flight? */
    @Selector()
    static loading(state: RestaurantStateModel): boolean {
        return state.isLoading;
    }

    /** Most recent error message (or null). */
    @Selector()
    static error(state: RestaurantStateModel): string | null {
        return state.error;
    }

    /** Total number of restaurants currently loaded. */
    @Selector()
    static count(state: RestaurantStateModel): number {
        return state.list.length;
    }

    // ─────── Joined selectors (depend on other selectors) ───────

    /** Expensive restaurants only. Depends on `list`. */
    @Selector([RestaurantState.list])
    static expensive(restaurants: Restaurant[]): Restaurant[] {
        return restaurants.filter(r => r.priceLevel >= 4);
    }
    /** Highly rated restaurants (rating >= 4.5). Depends on `list`. */
    @Selector([RestaurantState.list])
    static topRated(restaurants: Restaurant[]): Restaurant[] {
        return restaurants
            .filter(r => r.rating >= 4.5)
            .sort((a, b) => b.rating - a.rating)
    }

    /** UI-friendly summary object. Depends on TWO selectors. */
    @Selector([RestaurantState.list, RestaurantState.loading])
    static summary(restaurants: Restaurant[], loading: boolean) {
        return {
            total: restaurants.length,
            isLoading: loading,
            message: loading
                ? 'Loading restaurants…'
                : `${restaurants.length} restaurants loaded`
        };
    }

    // ─────── Lazy selector (returns a function for parameters) ───────

    /**
     * Returns a lookup function. Use when you need to find by ID at runtime.
     * Outer selector memoised; inner function is not per-argument cached.
     */
    @Selector()
    static byId(state: RestaurantStateModel) {
        return (id: number): Restaurant | undefined =>
            state.list.find(r => r.id === id);
    }

    @Selector([RestaurantState.list])
    static byCuisine(list: Restaurant[]) {
        return (cuisine: String) =>
            list.filter(r => r.cuisine === cuisine)
    }

    // @Selector()
    // static byId(id: number) {
    //     return createSelector([RestaurantState], (state: RestaurantStateModel) =>
    //         state.list.find(r => r.id === id)
    //     );
    // }


    @Action(RestaurantActions.LoadAll)
    loadAll(ctx: StateContext<RestaurantStateModel>) {
        ctx.patchState({
            isLoading: true,
            error: null
        });

        return this.RestaurantService.getAllRestaurants()
            .pipe(
                tap(restaurant => {
                    const freshRestaurantList = ctx.getState();
                    ctx.setState({ ...freshRestaurantList, list: restaurant, isLoading: false })
                }),
                catchError(err => {
                    ctx.patchState({ isLoading: false, error: err.message ?? 'Failed' });
                    return of([]);
                })
            )
    }

    @Action(RestaurantActions.LoadOne)
    loadOne(ctx: StateContext<RestaurantStateModel>, action: RestaurantActions.LoadOne) {
        ctx.patchState({
            isLoading: true
        })
        return this.RestaurantService.getRestaurantById(action.id).pipe(
            tap(restaurant => {
                ctx.patchState({
                    selected: restaurant,
                    isLoading: false
                })
            })
        )
    }

    @Action(RestaurantActions.LoadAllSucceeded)
    loadAllSucceeded(ctx: StateContext<RestaurantStateModel>, action: RestaurantActions.LoadAllSucceeded) {
        ctx.patchState({
            list: action.restaurants,
            isLoading: false,
            error: null
        });
    }

    @Action(RestaurantActions.LoadFailed)
    loadFailed(ctx: StateContext<RestaurantStateModel>, action: RestaurantActions.LoadFailed) {
        ctx.patchState({
            isLoading: false,
            error: action.error
        })
    }

}

