import {Injectable} from '@angular/core';
import {Action, Store} from '@tethys/store';


interface PrefixState {
  prefix: string
}

@Injectable({
  providedIn: 'root'
})
export class PrefixService extends Store<PrefixState> {

  constructor() {
    super({
      prefix: undefined
    });
  }

  @Action()
  setCurrentPrefix(value: string) {
    const state = this.snapshot;
    state.prefix = value;
    this.next(state);
  }
}
