import { Settings } from 'src/entity/settings';
import { Injectable } from '@angular/core';
import { Action, Store } from '@tethys/store';
import {Page} from '@yunzhi/ng-common';
import { HttpClient } from '@angular/common/http';
import {Observable, of, tap} from 'rxjs';
import {Assert} from '@yunzhi/utils';
import * as _ from "lodash";
/**
 * 系统配置状态管理
 */

interface SettingsState {
  pageData: Page<Settings>;
  httpParams: {size: number, page: number},
  getById: Settings;
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService extends Store<SettingsState> {

  constructor(private httpClient: HttpClient) {
    super({

    });
  }

  static pageData(state: SettingsState): Page<Settings> {
    return state.pageData;
  }

  static getById(status: SettingsState): Settings {
    return status.getById;
  }

  @Action()
  pageAction(payload: {page: number, size: number, name?: string}): Observable<Page<Settings>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');

    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<Settings>>('/settings/page', {params: payload})
      .pipe(
        tap(data => {
          state.pageData = data as Page<Settings>;
          this.next(state);
        }),
      );
  }


  @Action()
  getByIdAction(id: number): Observable<Settings> {
    Assert.isNumber(id, 'id类型不正确');

    return this.httpClient.get<Settings>(`/settings/${id}`).pipe(tap(data => {
      Assert.isNotNullOrUndefined(data, '返回的数据不能为空');

      const state = this.getState();
      state.getById = data as Settings;
      this.next(state);
    }));
  }

  @Action()
  updateAction(id: number, settings: Settings): Observable<Settings> {
    Assert.isNumber(id, 'id类型不正确');
    Assert.isNotNullOrUndefined(settings, 'settings类型不能为空');

    return this.httpClient.put<Settings>(`/settings/${id}`, settings).pipe(tap(data => {
      Assert.isNotNullOrUndefined(data, '返回的数据不能为空');

      const state = this.getState();
      settings = _.find(state.pageData.content, {id});
      if (settings) {
        settings.key = data.key;
        settings.value = data.value;
        settings.descripton = data.descripton;
      }

      this.next(state);
      this.pageAction(state.httpParams);
    }));
  }
}
