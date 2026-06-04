import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { Store } from '@ngxs/store';
import { RestaurantActions } from '../../../store/restaurant/restaurants.actions';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { RestaurantState } from '../../../store/restaurant/restaurants.state';
import { FormsModule} from '@angular/forms'
@Component({
  selector: 'app-restaurant-list',
  imports: [FormsModule, NzCardModule, NzSpinModule, NzEmptyModule, NzSelectModule],
  templateUrl: './restaurant-list.html',
  styleUrl: './restaurant-list.css',
})
export class RestaurantList implements OnInit {

  private store = inject(Store);
  // openRestaurants = this.store.selectSignal(RestaurantState.openrestaurants);
  topRated = this.store.selectSignal(RestaurantState.topRated);
  isLoading = this.store.selectSignal(RestaurantState.loading)
  // restaurantList = signal<Restaurant[]>([]);
  // isLoading = signal(false);
  cusinFilter = this.store.selectSignal(RestaurantState.byCuisine)
  cuisine = signal('')

  filtered = computed(() => {
    const filterFn = this.cusinFilter();
    return filterFn(this.cuisine())
  })
  // ngOnInit(): void {
  //   this.store.dispatch(new RestaurantActions.LoadAll())
  //     .subscribe(() => {
  //       const snap = this.store.snapshot().restaurant;
  //       this.restaurantList.set(snap.list)
  //       this.isLoading.set(snap.isLoading)

  //     })
  // }

  ngOnInit(): void {

    this.store.dispatch(new RestaurantActions.LoadAll());
  }
}
