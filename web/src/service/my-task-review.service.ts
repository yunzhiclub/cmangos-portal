import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Action, Store} from '@tethys/store';
import {Page} from '@yunzhi/ng-common';
import {Assert} from '@yunzhi/utils';
import {Observable, of, tap} from 'rxjs';
import {MyTaskReview} from 'src/entity/my-task-review';
import * as _ from 'lodash';
import {AccountService} from "./account.service";

/**
 * 任务审核 状态管理
 */
interface MyTaskReviewState {
  getById: MyTaskReview,
  pageData: Page<MyTaskReview>;
  httpParams: { size: number, page: number, name?: string, state?: number, accountId?: number },
}

@Injectable({
  providedIn: 'root'
})
export class MyTaskReviewService extends Store<MyTaskReviewState> {
  static getById(state: MyTaskReviewState) {
    return state.getById
  }

  constructor(private httpClient: HttpClient,
              private accountService: AccountService) {
    super({
      pageData: new Page<MyTaskReview>()
    });
  }

  static pageData(state: MyTaskReviewState): Page<MyTaskReview> {
    return state.pageData;
  }

  @Action()
  pageAction(payload: {
    page: number,
    size: number,
    name?: string,
    state?: number,
    accountId?: number
  }): Observable<Page<MyTaskReview>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');

    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<MyTaskReview>>('/myTaskReview/page', {params: payload})
      .pipe(tap(data => {
        state.pageData = data;
        this.next(state);
      }));
  }

  @Action()
  getById(id: number) {
    return this.httpClient.get<MyTaskReview>(`/myTaskReview/${id}`)
    .pipe(tap(data => {
      this.snapshot.getById = data;
      this.next(this.snapshot);
    }));
  }

  /**
   * 领取审核任务
   * @param myTaskReview
   */
  @Action()
  claim(myTaskReview: MyTaskReview): Observable<MyTaskReview> {
    return this.httpClient.post<MyTaskReview>(`/myTaskReview/claim/${myTaskReview.id}`, {})
      .pipe(tap(myTaskReview => {
        const find = _.find(this.snapshot.pageData.content, {id: myTaskReview.id});
        if (find) {
          find.state = myTaskReview.state;
          find.account = this.accountService.snapshot.currentUser;
          find.labelStudioProjectId = myTaskReview.labelStudioProjectId;
          this.next(this.snapshot);
        }
      }));
  }

  @Action()
  updateState(myTaskReview: MyTaskReview): Observable<number> {
    return this.httpClient.put<number>(`/myTaskReview/updateState/${myTaskReview.id}`, {})
      .pipe(tap(result => {
        const state = this.getState();
        if (state.getById?.id === myTaskReview.id) {
          state.getById.state = result;
        }

        if (Array.isArray(state?.pageData?.content)) {
          const find = _.find(state?.pageData?.content, {id: myTaskReview.id});
          if (find) {
            find.state = result;
          }
          this.next(state);
        }
      }));
  }

  deleteFromLabelStudio(myTaskReview: MyTaskReview): Observable<void> {
    if (!myTaskReview.labelStudioProjectId) {
      return of(null);
    }
    return this.httpClient.delete<void>(`/myTaskReview/deleteFromLabelStudio/${myTaskReview.id}`)
      .pipe(tap(() => myTaskReview.labelStudioProjectId = null));
  }

  rePushToLabelStudio(myTaskReview: MyTaskReview): Observable<number> {
    return this.httpClient.put<number>(`/myTaskReview/rePushToLabelStudio/${myTaskReview.id}`, {})
      .pipe(tap(v => myTaskReview.labelStudioProjectId = v));
  }
}
