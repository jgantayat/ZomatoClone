import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store, select, createSelectMap } from '@ngxs/store';

import { NzCardModule } from 'ng-zorro-antd/card';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzGridModule } from 'ng-zorro-antd/grid';

import { RestaurantQueries } from '../../../store/restaurant/restaurant-queries';
import { RestaurantState } from '../../../store/restaurant/restaurants.state';
import { RestaurantActions } from '../../../store/restaurant/restaurants.actions';
@Component({
  selector: 'app-restaurant-dashboard',
  imports: [CommonModule, NzCardModule, NzStatisticModule, NzGridModule],
  templateUrl: './restaurant-dashboard.html',
  styleUrl: './restaurant-dashboard.css',
})
export class RestaurantDashboard  implements OnInit{

  private store   = inject(Store);
  private queries = inject(RestaurantQueries);

  // ─── Batched selectors via createSelectMap ───
  vm = createSelectMap({
    list:      RestaurantState.list,
    loading:   RestaurantState.loading,
    count:     RestaurantState.count,
    expensive: RestaurantState.expensive,
    topRated:  RestaurantState.topRated,
    summary:   RestaurantState.summary,
    favourites: RestaurantQueries.favouriteRestaurants   // meta selector
  });

  // ─── Dynamic selectors built per-argument ───
  italian = select(this.queries.byCuisine('Italian'));
  cheap   = select(this.queries.byPriceRange(1, 2));

  // ─── Lazy selector usage ───
  byId = select(RestaurantState.byId);

  ngOnInit() {
    this.store.dispatch(new RestaurantActions.LoadAll());
  }

  // Example: imperative lookup using the lazy selector
  logRestaurant(id: number) {
    const r = this.byId()(id);
    console.log('Looked up:', r);
  }


}
