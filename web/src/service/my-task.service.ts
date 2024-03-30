import {Injectable} from '@angular/core';
import {Action, Store} from "@tethys/store";
import {MyTask, MyTaskStates} from '../entity/my-task';
import {Page} from "@yunzhi/ng-common";
import {HttpClient} from "@angular/common/http";
import {Observable, of, tap} from 'rxjs';
import {Assert} from "@yunzhi/utils";
import * as _ from 'lodash';

interface MyTaskStore {
  pageData: Page<MyTask>;
  httpParams: { size: number, page: number, name?: string, state?: number },
  getById: MyTask;
  httpParamsMyTaskItem: { size: number, page: number },
  myTaskId: number
}

@Injectable({
  providedIn: 'root'
})
export class MyTaskService extends Store<MyTaskStore> {
  constructor(private httpClient: HttpClient) {
    super({
      pageData: new Page<MyTask>(),
      getById: {} as MyTask,
      httpParamsMyTaskItem: {size: 0, page: 0},
      myTaskId: undefined
    });
  }
  static pageData(state: MyTaskStore): Page<MyTask> {
    return state.pageData;
  }

  static getById(state: MyTaskStore): MyTask {
    return state.getById;
  }

  @Action() pageAction(payload: {
    page: number,
    size: number,
    name?: string,
    state?: number
  }): Observable<Page<MyTask>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');

    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<MyTask>>('/myTask/page', {params: payload})
      .pipe(tap(data => {
        state.pageData = data;
        this.next(state);
      }));
  }

  pageOfAdmin(payload: {
    page: number,
    size: number,
    name?: string,
    myTaskId?: number,
    annotatorId?: number,
    state?: number,
    accountId?: number,
  }): Observable<Page<MyTask>> {
    return this.httpClient.get<Page<MyTask>>('/myTask/pageOfAdmin',{params: payload})
  }

  @Action()
  pushTask(id: number): Observable<MyTask> {
    return this.httpClient.put<MyTask>(`/myTask/pushTask/${id}`, {id}).pipe(tap(data => {
      const state = this.snapshot;
      const myTask = _.find(state.pageData.content, {id}) as MyTask;
      // 预防为空
      if (myTask) {
        myTask.bePushed = data.bePushed;
        myTask.labelProjectId = data.labelProjectId;
        this.next(state);
      }
      this.pageAction(state.httpParams);
    }))
  }


  /**
   * 获取当前登录用户未完成的任务
   * id: 用户id
   * return: 未完成任务数量
   */
  getUnFinishTaskCount(): Observable<number> {
    return this.httpClient.get<number>('/myTask/getUnFinishTaskCount');
  }

  /**
   * 领取任务
   * @param taskId 任务id
   */
  getTask(taskId: number): Observable<number> {
    return this.httpClient.put<number>(`/myTask/getTask`, {taskId});
  }

  @Action()
  pushMyTaskToLabelStudio(id: number): Observable<void> {
    return this.httpClient.put<void>(`/myTask/pushToLabelStudioOfCurrentAccount/${id}`, {})
      .pipe(tap(v => {
        if (this.snapshot.getById?.id === id) {
          this.snapshot.getById.bePushed = true;
        }

        if (Array.isArray(this.snapshot.pageData?.content)) {
          const myTask = this.snapshot.pageData.content.find(v => v.id === id);
          if (myTask) {
            myTask.bePushed = true;
            myTask.state = MyTaskStates.imported.value
          }
        }
        this.next(this.snapshot);
      }));
  }

  @Action()
  getById(id: number): Observable<MyTask> {
    return this.httpClient.get<MyTask>(`/myTask/${id}`)
      .pipe(tap(data => {
        this.snapshot.getById = data;
        this.next(this.snapshot);
      }));
  }

  /**
   * 获取标注员已完成的任务数量
   */
  getDoneTaskCount(): Observable<number> {
    return of(0);
    // return this.httpClient.get<number>(`/myTask/getDoneTaskCount`);
  }

  /**
   * 标注员完成的任务数量
   */
  getAnnotatedTaskCount(): Observable<number> {
    return of(0);
    // return this.httpClient.get<number>(`/myTask/getAnnotatedTaskCount`);
  }

  /**
   * 标注的人物数量
   * */
  getAnnotateAccountCount(): Observable<number> {
    return of(0);
    // return this.httpClient.get<number>(`/myTask/getAnnotateAccountCount`);
  }

  /**
   * 标注审核通过的人物数量
   * */
  getAnnotateSuccessAccountCount(): Observable<number> {
    return of(0);
    // this.httpClient.get<number>(`/myTask/getAnnotateSuccessAccountCount`);
  }

  rePushToLabelStudio(myTask: MyTask): Observable<number> {
    return this.httpClient.put<number>(`/myTask/rePushToLabelStudio/${myTask.id}`, {})
      .pipe(tap(v => myTask.labelProjectId = v));
  }
}
