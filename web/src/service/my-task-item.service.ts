import {Injectable} from '@angular/core';
import {Page} from "@yunzhi/ng-common";
import {MyTaskItem} from "../entity/my-task-item";
import {Action, Store} from '@tethys/store';
import {HttpClient} from "@angular/common/http";

interface MyTaskItemStore  {
  httpParams: { size: number, page: number, },
  pageData: Page<MyTaskItem>;
  myTaskId: number
}

@Injectable({
  providedIn: 'root'
})
export class MyTaskItemService extends Store<MyTaskItemStore> {

  constructor(private httpClient: HttpClient) {
    super({})
  }

  static pageData(state: MyTaskItemStore): Page<MyTaskItem> {
    return state.pageData;
  }
}
