import { Component, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { Restaurant } from '../../../core/models/restaurant';
import { RestaurantActions } from '../../../shared/state/restaurants.actions';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSpinModule } from 'ng-zorro-antd/spin';
@Component({
  selector: 'app-restaurant-list',
  imports: [NzCardModule, NzSpinModule],
  templateUrl: './restaurant-list.html',
  styleUrl: './restaurant-list.css',
})
export class RestaurantList implements OnInit {

  private store = inject(Store);
  restaurantList = signal<Restaurant[]>([]);
  isLoading = signal(false);

  ngOnInit(): void {
    this.store.dispatch(new RestaurantActions.LoadAll())
      .subscribe(() => {
        const snap = this.store.snapshot().restaurant;
        this.restaurantList.set(snap.list)
        this.isLoading.set(snap.isLoading)

      })
  }

}
