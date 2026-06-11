import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { select, Store } from '@ngxs/store';
import { RestaurantActions } from '../../../store/restaurant/restaurants.actions';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { RestaurantState } from '../../../store/restaurant/restaurants.state';
import { FormsModule} from '@angular/forms'

import { NzListModule } from 'ng-zorro-antd/list';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzTagModule } from 'ng-zorro-antd/tag';

@Component({
  selector: 'app-restaurant-list',
  imports: [FormsModule, NzCardModule, NzSpinModule, NzEmptyModule, NzSelectModule, NzListModule, NzAlertModule, NzTagModule],
  templateUrl: './restaurant-list.html',
  styleUrl: './restaurant-list.css',
})
export class RestaurantList implements OnInit {

  private store = inject(Store);

  // Live, reactive reads — Day 03's big payoff
  restaurants = select(RestaurantState.list);
  loading     = select(RestaurantState.loading);
  error       = select(RestaurantState.error);
  count       = select(RestaurantState.count);
  topRated    = select(RestaurantState.topRated);

  ngOnInit() {
    // Fire-and-forget — selectors will reflect new state automatically
    this.store.dispatch(new RestaurantActions.LoadAll());
  }
}
