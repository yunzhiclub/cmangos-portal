import { Injectable } from '@angular/core';
import {Page} from "@yunzhi/ng-common";
import {Settings} from "../entity/settings";
import {Statistics} from "../entity/statistics";
import {Action, Store} from "@tethys/store";
import {HttpClient} from "@angular/common/http";
import {Observable, tap} from "rxjs";
import {Assert} from "@yunzhi/utils";


interface StatisticState {
  pageData: Page<Statistics>;
  httpParams: {size: number, page: number},
}
@Injectable({
  providedIn: 'root'
})
export class StatisticService extends Store<StatisticState>{

  static pageData(state: StatisticState): Page<Statistics> {
    return state.pageData;
  }
  constructor(private httpClient: HttpClient) {
    super({})
  }

  @Action()
  pageAction(payload: {page: number, size: number}): Observable<Page<Statistics>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');

    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<any>("/statistics/page", {params: payload})
      .pipe(
        tap(data => {
          state.pageData = data as Page<Statistics>;
          this.next(state);
        }),
      );
  }
}
