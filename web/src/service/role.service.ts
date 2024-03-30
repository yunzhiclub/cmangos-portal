import {Injectable} from '@angular/core';
import {Action, Store} from '@tethys/store';
import {Role} from '../entity/role';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs';

interface RoleState {
  getAll: Role[];
}

@Injectable({
  providedIn: 'root'
})
export class RoleService extends Store<RoleState> {

  constructor(private httpClient: HttpClient) {
    super({getAll: []});
  }

  static getAll(state: RoleState) {
    return state.getAll;
  }

  @Action()
  getAll() {
    this.httpClient.get<Role[]>('/role')
      .pipe(tap(roles => {
        const state = this.snapshot;
        state.getAll = roles;
        this.next(state);
      })).subscribe();
  }
}
