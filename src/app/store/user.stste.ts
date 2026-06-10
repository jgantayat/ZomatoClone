// src/app/store/user/user.state.ts

import { Injectable } from '@angular/core';
import { State, Selector } from '@ngxs/store';

export interface UserStateModel {
  favouriteIds: number[];
}

@State<UserStateModel>({
  name: 'user',
  defaults: {
    favouriteIds: [1, 4]   // pre-seed for demo
  }
})
@Injectable()
export class UserState {

  @Selector()
  static favouriteIds(state: UserStateModel): number[] {
    return state.favouriteIds;
  }
}