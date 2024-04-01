import {Injectable} from '@angular/core';
import {User} from 'src/entity/user';
import {Action, Store} from '@tethys/store';
import {Page} from '@yunzhi/ng-common';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Router} from '@angular/router';
import {Observable, map, tap, of} from 'rxjs';
import {Assert} from '@yunzhi/utils';
import * as _ from 'lodash';
import {Role} from '../entity/role';


/**
 * 用户管理存储状态
 */
interface UserState extends Store<User> {
  pageData: Page<User>;
  httpParams: {size: number, page: number, name?: string},
  getById: User;
  currentUser: User;
  getAllUser: User[]
}

/**
 * 用户管理service
 */
@Injectable({
  providedIn: 'root'
})
export class UserService extends Store<UserState> {

  static currentUser(state: UserState): User {
    return state.currentUser;
  }

  static getById(status: UserState): User {
    return status.getById;
  }

  static getAllUser(status: UserState): User[] {
    return status.getAllUser;
  }

  static pageData(state: UserState): Page<User> {
    return state.pageData;
  }

  constructor(protected httpClient: HttpClient,
              protected router: Router) {
    super({
      currentUser: null as User,
      pageData: new Page<User>(),
      httpParams: {page: 0, size: 0, name: ''},
      getById: {} as User,
      getAllUser: [],
    });
  }

  @Action()
  addAction(account: {username: string, name: string}): Observable<User> {
    Assert.isNotNullOrUndefined(account.username, 'username is null');

    return this.httpClient.post<User>('/user', {
      username: account.username,
      name: account.name
    })
      .pipe(tap(value => {
        const state = this.getState();
        state.pageData.content.unshift(value as User);
        this.next(state);
      }));
  }

  @Action()
  deleteAction(id: number): Observable<void> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.delete<void>(`/user/${id}`).pipe(tap(() => {
      const state = this.getState();
      state.pageData.content = state.pageData.content.filter(user => user.id !== id);
      this.next(state);

      this.pageAction(state.httpParams);
    }));
  }

  @Action()
  getById(id: number): Observable<User> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.get<User>(`/user/${id}`).pipe(tap(data => {
      const state = this.getState();
      state.getById = data as User;
      this.next(state);
    }))
  }

  @Action()
  getAllUser(): Observable<User[]> {
    return this.httpClient.get<User[]>(`/user/getAllUser`).pipe(tap(data => {
      const state = this.getState();
      state.getAllUser = data as User[];
      this.next(state);
    }))
  }

  @Action()
  resetPassword(id: number): Observable<string> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.put<{message: string}>(`/user/resetPassword/${id}`, {}).pipe(map(v => v.message));
  }

  @Action()
  updateAction(id: number, account: {name: string, roles: Role[]}): Observable<User> {
    Assert.isNumber(id, 'id类型不正确');
    // Assert.isNotNullOrUndefined(account.username);

    account = account as User;
    return this.httpClient.put<User>(`/user/${id}`, account).pipe(tap(value => {
      const state = this.getState();
      account = _.find(state.pageData.content, {id}) as User;
      if (account) {
        account.name = value.name;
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
  pageAction(payload: {page: number, size: number, name?: string}): Observable<Page<User>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');

    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<User>>('/user/page', {params: payload})
      .pipe(
        tap(data => {
          state.pageData = data as Page<User>;
          this.next(state);
        }),
      );
  }

  /**
   * 用户名密码进行登录 basic加密用户名和密码
   * @param user
   */
  @Action()
  login(user: {username: string; password: string}): Observable<User> {
    user = user as User;
    let headers = new HttpHeaders();

    headers = headers.append('Content-Type', 'application/x-www-form-urlencoded')
    headers = headers.append('Authorization',
      'Basic ' + btoa(this.toBinary(user.username + ':' + user.password)));
    // 发起get请求并返回
    return this.httpClient.get<User>(`/user/login`, {headers})
      .pipe(tap(data => {
        this.setCurrentLoginUser(data);
      }));
  }

  /**
   * 解决btoa不支持特殊字符的问题
   * @param str
   */
  toBinary(str: string) {
    let result = "";

    str = encodeURIComponent(str);

    for (let i = 0; i < str.length; i++)
      if (str[i] == "%") {
        result += String.fromCharCode(parseInt(str.substring(i + 1, i + 3), 16));
        i += 2;
      } else
        result += str[i];

    return result;
  }

  /**
   * 退出系统
   */
  @Action()
  logout(): Observable<void> {
    return this.httpClient.get<void>(`/user/logout`);
  }

  /**
   * 初始化当前登录的用户
   *
   */
  @Action()
  initCurrentLoginUser(): Observable<void> {
    return this.httpClient.get<User>('/user/currentLoginUser').pipe(map(data => {
      /*存在当前登录的用户，更新状态 否则跳转登录界面*/
      if (data) {
        const state = this.getState();
        state.currentUser = data as User;
        this.next(state);
      } else {
        this.router.navigateByUrl('login').then();
      }
    }));
  }

  register(user: {name: string; email: string; username: string; password: string;}): Observable<void> {
    return this.httpClient.post<void>('/user/register', user);
  }

  /**
   * 获取当前登录的用户
   */

  setCurrentLoginUser(user: User): void {
    const state = this.getState();
    if (user) {
      state.currentUser = user;
    }
    this.next(state);
  }

  @Action()
  changeState(id: number): Observable<boolean> {
    Assert.isNumber(id, 'id类型不正确');

    return this.httpClient.put<boolean>(`/user/changeState`, {accountId: id}).pipe(tap(v => {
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

  /**
   * @param newPassword 新密码
   * @param oldPassword 旧密码
   */
  updatePassword(newPassword: string, oldPassword: string): Observable<void> {
    return this.httpClient.put<void>('/user/updatePassword', {oldPassword, newPassword});
  }

  /**
   * 校验密码是否正确
   * @param oldPassword 密码
   */
  checkPasswordIsRight(oldPassword: string): Observable<boolean> {
    const param = new HttpParams().set('oldPassword', oldPassword);
    return this.httpClient.get<boolean>('/user/checkPasswordIsRight', {params: param});
  }

  getAllRoles(): Observable<Role[]> {
    return of([]);
    // return this.httpClient.get<Role[]>('/user/getAllRoles');
  }

}
