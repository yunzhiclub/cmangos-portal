import {Injectable} from '@angular/core';
import {Task} from '../entity/task';
import {Page} from '@yunzhi/ng-common';
import {Action, Store} from '@tethys/store';
import {HttpClient, HttpParams} from '@angular/common/http';
import {map, Observable, of, tap} from 'rxjs';
import {Assert} from '@yunzhi/utils';
import {TaskStates} from '../share/task-state-pipe/task-status.pipe';
import {environment} from '../environments/environment';
import * as _ from 'lodash';

/**
 * 任务列表 状态管理
 */
interface TaskState {
  pageUnpublishedTasks: Page<Task>;
  pageData: Page<Task>;
  all: Task[];
  httpParams: {size: number, page: number, prefix?: string, state?: number, form: 'owner' | 'annotator', sort?: string},
  task: Task
}

@Injectable({
  providedIn: 'root'
})
export class TaskService extends Store<TaskState> {
  constructor(private httpClient: HttpClient) {
    super({
      all: [],
      httpParams: {
        size: environment.size, page: 0, prefix: '', state: TaskStates.done.value, form: 'owner',
        sort: 'id,asc'
      },
    })
  }

  static pageUnpublishedTasks(state: TaskState):  Page<Task> {
    return state.pageUnpublishedTasks;
  }

  static pageData(state: TaskState): Page<Task> {
    return state.pageData;
  }

  static task(state: TaskState): Task {
    return state.task;
  }

  @Action()
  pageOfCustomer(payload: {page: number, size: number, prefix?: string, state?: number}): Observable<Page<Task>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');
    //获取state快照
    const state = this.snapshot;
    return this.httpClient.get<Page<Task>>('/task/pageOfCustomer', {params: payload})
      .pipe(
        tap(data => {
          state.pageData = data as Page<Task>;
          this.next(state);
        }),
      );
  }

  @Action()
  clearPageData() {
    const state = this.snapshot;
    state.pageData = new Page<Task>();
    this.next(state);
  }

  @Action()
  pageAction(payload: {page: number, size: number, prefix?: string, state?: number, onlyShowPublished?: boolean, form: 'owner' | 'annotator', sort?: string}): Observable<Page<Task>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');
    Assert.isString(payload.form, 'form必须是字符串');
    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<Task>>('/task/page', {params: payload})
      .pipe(
        tap(data => {
          state.pageData = data as Page<Task>;
          this.next(state);
        }),
      );
  }

  @Action()
  setTask(task: Task) {
    this.snapshot.task = task;
    this.next(this.snapshot);
  }

  @Action()
  getOrInitTasks(payload: {bucket: string, prefix: string}[]): Observable<Task[]> {
    if (payload.length === 0) {
      return of([]);
    }
    return this.httpClient.post<Task[]>(`/task/getOrInitTasks`, payload)
      .pipe(tap(tasks => {
        this.snapshot.all = tasks;
        this.next(this.snapshot);
      }));
  }

  @Action()
  getCurrentTask(bucketName: string, prefix: string): Observable<Task | null> {
    if (prefix) {
      return this.httpClient.post<Task>(`/task/${bucketName}`, {prefix})
        .pipe(tap(task => {
          this.snapshot.task = task;
          this.next(this.snapshot);
        }));
    } else {
      this.snapshot.task = null;
      this.next(this.snapshot);
      return of(null);
    }
  }

  @Action()
  initDone(task: Task, objectCount: number, imageCount: number): Observable<number> {
    return this.httpClient.put<number>(`/task/state/initDone/${task.id}`, {objectCount, imageCount})
      .pipe(tap((state) => {
        task.objectCount = objectCount;
        task.imageCount = imageCount;
        this.setTaskState(task.id, state);
      }));
  }

  @Action()
  publish(task: Task, publishTime: number): Observable<number> {
    return this.httpClient.put<number>(`/task/state/publish/${task.id}`, {publishTime})
      .pipe(tap((state) => {
        this.setTaskState(task.id, state);
      }));
  }

  private setTaskState(id: number, state: number) {
    const snapshot = this.snapshot;
    if (snapshot.task?.id === id) {
      snapshot.task.state = state;
    }

    if (Array.isArray(snapshot.pageData?.content)) {
      snapshot.pageData.content.forEach(t => {
        if (t.id === id) {
          t.state = state;
        }
      })
    }

    if (Array.isArray(snapshot.all)) {
      snapshot.all.forEach(t => {
        if (t.id === id) {
          t.state = state;
        }
      })
    }

    if (Array.isArray(snapshot.pageUnpublishedTasks?.content)) {
      snapshot.pageUnpublishedTasks.content.forEach(t => {
        if (t.id === id) {
          t.state = state;
        }
      })
    }
    this.next(snapshot);
  }

  @Action()
  claimOfCurrentAccount(id: number): Observable<number> {
    return this.httpClient.put<number>(`/task/claimOfCurrentAccount/${id}`, {});
  }

  /**
   * 批量设置为已下载
   * @param tasks
   */
  batchUpdateStateToDownloaded(tasks: Task[]): Observable<void> {
    const state = this.getState();
    const ids = new Array<number>()
    tasks.forEach(v => ids.push(v.id))
    return this.httpClient.put<number[]>('/task/state/batchUpdateToDownloaded', ids).pipe(map(() => {
      tasks.forEach(v => {
        const task = _.find(state.pageData.content, {id: v.id}) as Task;
        if (task) {
          task.state = TaskStates.downloaded.value
        }
      })
      this.next(state)
    }))
  }

  /**
   * 生成下载命令
   */
  generatingDownloadsString(savePath: string, minioAlias: string, tasks: Task[]): string {
    let downloadsString = '';
    const preUrl = `mc cp --limit-download 2M --recursive ` + minioAlias + '/';
    tasks.forEach(v => {
      downloadsString += preUrl + v.bucket + '/' + v.prefix + ' ' + savePath + (savePath.includes(':') ? '\\' : '/') + v.prefix + ' & ';
    });

    return downloadsString;
  }

  @Action()
  pageUnpublishedTasks(bucket: string, prefix: string, param: {page: number, size: number}): Observable<Page<Task>> {
    const httpParams = new HttpParams()
      .append("bucket", bucket)
      .append("parentPrefix", prefix)
      .append("page", param.page)
      .append("size", param.size);

    return this.httpClient.get<Page<Task>>(`/task/pageUnpublishedTasks`, {params: httpParams})
      .pipe(tap(tasks => {
        this.snapshot.pageUnpublishedTasks = tasks;
        this.next(this.snapshot);
      }));
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`/task/${id}`);
  }
}


