import {Injectable} from '@angular/core';
import {Account, ContainerStates} from 'src/entity/account';
import {Action, Store} from '@tethys/store';
import {Page} from '@yunzhi/ng-common';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Router} from '@angular/router';
import {Observable, map, tap, delay, of} from 'rxjs';
import {Assert} from '@yunzhi/utils';
import * as _ from 'lodash';
import {environment} from '../environments/environment';
import {Role} from '../entity/role';


/**
 * 用户管理存储状态
 */
interface AccountState extends Store<Account> {
  pageData: Page<Account>;
  httpParams: {size: number, page: number, name?: string},
  getById: Account;
  currentUser: Account;
  getAllUser: Account[]
}

/**
 * 用户管理service
 */
@Injectable({
  providedIn: 'root'
})
export class AccountService extends Store<AccountState> {
  static currentUser(state: AccountState): Account {
    return state.currentUser;
  }

  static getById(status: AccountState): Account {
    return status.getById;
  }

  static getAllUser(status: AccountState): Account[] {
    return status.getAllUser;
  }

  static pageData(state: AccountState): Page<Account> {
    return state.pageData;
  }

  constructor(protected httpClient: HttpClient,
              protected router: Router) {
    super({
      currentUser: null as Account,
      pageData: new Page<Account>(),
      httpParams: {page: 0, size: 0, name: ''},
      getById: {} as Account,
      getAllUser: [],
    });
  }

  @Action()
  addAction(account: {username: string, wechatNum: string, name: string}): Observable<Account> {
    Assert.isNotNullOrUndefined(account.username, 'username is null');

    return this.httpClient.post<Account>('/account', {
      username: account.username,
      wechatNum: account.wechatNum,
      name: account.name
    })
      .pipe(tap(value => {
        const state = this.getState();
        state.pageData.content.unshift(value as Account);
        this.next(state);
      }));
  }

  @Action()
  deleteAction(id: number): Observable<void> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.delete<void>(`/account/${id}`).pipe(tap(() => {
      const state = this.getState();
      state.pageData.content = state.pageData.content.filter(user => user.id !== id);
      this.next(state);

      this.pageAction(state.httpParams);
    }));
  }

  @Action()
  getById(id: number): Observable<Account> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.get<Account>(`/account/${id}`).pipe(tap(data => {
      const state = this.getState();
      state.getById = data as Account;
      this.next(state);
    }))
  }

  @Action()
  getAllUser(): Observable<Account[]> {
    return this.httpClient.get<Account[]>(`/account/getAllUser`).pipe(tap(data => {
      const state = this.getState();
      state.getAllUser = data as Account[];
      this.next(state);
    }))
  }

  @Action()
  resetPassword(id: number): Observable<string> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.put<{message: string}>(`/account/resetPassword/${id}`, {}).pipe(map(v => v.message));
  }

  @Action()
  updateAction(id: number, account: {name: string, wechatNum: string, roles: Role[]}): Observable<Account> {
    Assert.isNumber(id, 'id类型不正确');
    // Assert.isNotNullOrUndefined(account.username);

    account = account as Account;
    return this.httpClient.put<Account>(`/account/${id}`, account).pipe(tap(value => {
      const state = this.getState();
      account = _.find(state.pageData.content, {id}) as Account;
      if (account) {
        account.name = value.name;
        account.wechatNum = value.wechatNum;
        account.roles = value.roles;
      }

      this.next(state);
      this.pageAction(state.httpParams);
    }));
  }

  /**
   * 分页数据
   */
  @Action()
  pageAction(payload: {page: number, size: number, name?: string}): Observable<Page<Account>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');

    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<Account>>('/account/page', {params: payload})
      .pipe(
        tap(data => {
          state.pageData = data as Page<Account>;
          this.next(state);
        }),
      );
  }

  /**
   * 用户名密码进行登录 basic加密用户名和密码
   * @param user
   */
  @Action()
  login(user: {username: string; password: string}): Observable<Account> {
    user = user as Account;
    let headers = new HttpHeaders();

    headers = headers.append('Content-Type', 'application/x-www-form-urlencoded')
    headers = headers.append('Authorization',
      'Basic ' + btoa(user.username + ':' + encodeURIComponent(user.password)));
    // 发起get请求并返回
    return this.httpClient.get<Account>(`/account/login`, {headers})
      .pipe(tap(data => {
        this.setCurrentLoginUser(data);
      }));
  }

  /**
   * 退出系统
   */
  @Action()
  logout(): Observable<void> {
    return this.httpClient.get<void>(`/account/logout`);
  }

  /**
   * 初始化当前登录的用户
   *
   */
  @Action()
  initCurrentLoginUser(): Observable<void> {
    return this.httpClient.get<Account>('/account/currentLoginUser').pipe(map(data => {
      /*存在当前登录的用户，更新状态 否则跳转登录界面*/
      if (data) {
        const state = this.getState();
        state.currentUser = data as Account;
        this.next(state);
      } else {
        this.router.navigateByUrl('login').then();
      }
    }));
  }

  /**
   * 获取当前登录的用户
   */

  setCurrentLoginUser(user: Account): void {
    const state = this.getState();
    if (user) {
      state.currentUser = user;
    }
    this.next(state);
  }

  @Action()
  changeState(id: number): Observable<boolean> {
    Assert.isNumber(id, 'id类型不正确');

    return this.httpClient.put<boolean>(`/account/changeState`, {accountId: id}).pipe(tap(v => {
      const state = this.getState();
      state.pageData.content.forEach((value => {
        if (value.id === id) {
          value.state = v;
        }
      }))

      this.next(state);
      //  this.pageAction(state.httpParams);
    }));
  }


  @Action()
  syncContainerState(id: number): Observable<number> {
    return this.httpClient.put<number>(`/account/syncContainerState/${id}`, {})
      .pipe(tap(data => {
        const state = this.snapshot;
        const account = _.find(state.pageData.content, {id}) as Account;
        // 预防为空
        if (account) {
          account.containerState = data;
          this.next(state);
        }
      }));
  }

  @Action()
  createContainer(account: Account): Observable<{containerName: string, containerPort: number}> {
    return this.httpClient
      .put<{containerName: string, containerPort: number}>(`/account/createContainer/${account.id}`, {})
      .pipe(tap(data => {
        account.containerName = data.containerName;
        account.containerPort = data.containerPort;
        account.containerState = ContainerStates.stop.value;
        const state = this.snapshot;
        const item = _.find(state.pageData.content, v => v.id === account.id) as Account;
        // 预防为空
        if (item) {
          item.containerName = data.containerName;
          item.containerPort = data.containerPort;
          item.containerState = ContainerStates.stop.value;
          this.next(state);
        }
      }));
  }

  startContainerOfCurrentAccount(): Observable<number> {
    return this.httpClient.put<number>(`/account/startContainerOfCurrentAccount`, {})
      .pipe(tap(state => {
        this.snapshot.currentUser.containerState = state;
        this.next(this.snapshot);
      }));
  }

  createContainerOfCurrentAccount(): Observable<number> {
    return this.httpClient.put<number>(`/account/createContainerOfCurrentAccount`, {})
      .pipe(tap(state => {
        this.snapshot.currentUser.containerState = state;
        this.next(this.snapshot);
      }));
  }

  @Action()
  startContainer(id: number): Observable<number> {
    return this.httpClient
      .put<number>(`/account/startContainer/${id}`, {})
      .pipe(tap(result => {
        const state = this.snapshot;
        const item = _.find(state.pageData.content, v => v.id === id) as Account;

        if (!!item) {
          item.containerState = result;
          this.next(state);
        }
      }));
  }

  @Action()
  stopContainer(id: number): Observable<number> {
    return this.httpClient
      .put<number>(`/account/stopContainer/${id}`, {})
      .pipe(tap(result => {
        const state = this.snapshot;
        const item = _.find(state.pageData.content, v => v.id === id) as Account;

        if (!!item) {
          item.containerState = result;
          this.next(state);
        }
      }));
  }

  getAllAuditor(): Observable<Account[]> {
    return this.httpClient.get<Account[]>('/account/getAllAuditor');
  }

  getAllAnnotator(): Observable<Account[]> {
    return this.httpClient.get<Account[]>('/account/getAllAnnotator');
  }

  getCurrentAccountLabelStudioUrl(): string {
    return this.getAccountLabelStudioUrl(this.snapshot.currentUser);
  }

  getAccountLabelStudioUrl(account: Account, projectId?: number): string {
    if (!account.containerName || !account.containerPort) {
      return '';
    }
    const suffix = projectId ? `projects/${projectId}/data` : '';
    if (environment.production) {
      if (environment.cd) {
        return `http://${account.containerName}.task.mengyunzhi.cn:81/${suffix}`;
      } else {
        return `http://${account.containerName}.task.cd.yunzhi.club:81/${suffix}`;
      }
    } else {
      return `http://localhost:${account.containerPort}/${suffix}`;
    }
  }

  /**
   * @param newPassword 新密码
   * @param oldPassword 旧密码
   */
  updatePassword(newPassword: string, oldPassword: string): Observable<void> {
    return this.httpClient.put<void>('/account/updatePassword', {oldPassword, newPassword});
  }

  /**
   * 校验密码是否正确
   * @param oldPassword 密码
   */
  checkPasswordIsRight(oldPassword: string): Observable<boolean> {
    const param = new HttpParams().set('oldPassword', oldPassword);
    return this.httpClient.get<boolean>('/account/checkPasswordIsRight', {params: param});
  }

  getAllRoles(): Observable<Role[]> {
    return of([]);
    // return this.httpClient.get<Role[]>('/account/getAllRoles');
  }

}
