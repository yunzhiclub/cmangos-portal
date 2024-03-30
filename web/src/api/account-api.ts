import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpErrorResponse, HttpHeaders, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {Assert, randomBoolean, randomNumber, randomString} from "@yunzhi/utils";
import {Account} from "../entity/account";
import {generatePage} from "@yunzhi/ng-common";
import {Role} from "../entity/role";

export class AccountApi implements MockApiInterface {

  roles = [{
    id: randomNumber(),
    key: 'role_admin',
    name: '管理员'
    },{
    id: randomNumber(),
    key: 'role_annotation',
    name: '标注员'
  },{
    id: randomNumber(),
    key: 'role_annotator',
    name: '审核员'
  },{
    id: randomNumber(),
    key: 'role_customer',
    name: '客户(甲方)'
  }] as Role[];

  private sessionKey = 'currentLoginUser';
  /**
   * 模拟成员
   * @private
   */
  private names = ['吴季分', '柯晓彬', '祝杰'];


  getOneUser(id: number): Account {
    return {
      id, username: randomString('username', 4),
    } as Account;
  }

  getInjectors(): ApiInjector[] {
    return [{
      url: '/account/login',
      method: 'GET',
      description: '登录',
      result: (urlMatches: any, options: { headers: HttpHeaders }) => {
        const auth = options.headers.get('Authorization');
        if (auth === null) {
          const xAuthToken = options.headers.get('x-auth-token');
          if (xAuthToken === null) {
            return new Observable<HttpErrorResponse>(subscriber => {
              subscriber.error(new HttpErrorResponse({status: 401}));
              subscriber.complete();
            });
          } else {
            return {};
          }
        } else {
          const auths = atob(auth!.substring(6)).split(':');

          const username = auths[0];
          const password = auths[1];
          //设定为用户名不为null 密码为yunzhi 可登录
          if (username !== null && password === 'yunzhi') {
            const user = {
              id: randomNumber(), username, password,
              roles: [
                {id: randomNumber(), key: 'ROLE_ADMIN', name: '管理员'}
              ] ,
            } as Account;
            // 设置user基本信息
            user.username = randomString('姓名');
            this.setCurrentLoginUser(user);
            return user;
          } else {
            return new Observable<HttpErrorResponse>(subscriber => {
              subscriber.error(new HttpErrorResponse({status: 401}));
              subscriber.complete();
            });
          }
        }
      }
    }, {
      method: 'GET', url: '/account/currentLoginUser', description: '获取当前登录用户', result: () => {
        return {
          id: 1, username: randomString('userName', 4),
          containerState: 2,
          roles: [
            {id: randomNumber(), key: 'role_annotator', name: '标注员'},
            // {id: randomNumber(), key: 'role_customer', name: '客户'}
          ] ,
          containerUsername: randomString('', 8),
          containerPassword: randomString('', 6)
        } as Account;
      }
    }, {
      method: 'POST',
      url: '/account',
      result: (urlMatcher: any, options: { body: { username: string, wechatNum: string, name: string } }) => {
        const account = options.body as Account;
        return {
          id: randomNumber(10),
          username: account.username,
          wechatNum: account.wechatNum,
          name: account.name,
          roles: [
            {id: randomNumber(), key: 'ROLE_ADMIN', name: '管理员'}
          ] ,
          state: randomBoolean(),
          labelAddress: 'https://' + randomString('', 3),
        } as Account
      }
    }, {
      url: '/account/resetPassword/:id', method: 'PUT', result: randomString('', 6)
    }, {
      url: '/user/:id', method: 'GET', result: (urlMatcher: any) => {
        const id = urlMatcher['id'] ? +urlMatcher['id'] : randomNumber(10);
        return this.getOneUser(id);
      }
    }, {
      url: '/account/:id', method: 'PUT', result: (params: { id: string }, options: { body: { username: string } }) => {
        const user = options.body as Account;
        const id = +params.id;
        return {
          id, username: user.username,
        } as Account
      }
    }, {
      url: '/account/:id', method: 'DELETE',
    }, {
      url: '/account/changeState/:id', method: 'PUT', result: randomBoolean()
    }, {
      url: '/account/getAll', method: 'GET', result: (urlMatch: string[], options: RequestOptions) => {
        const param = options.params as HttpParams;
        const name = '';
        return this.getUsers(randomNumber(20), name);
      }
    }, {
      method: 'PUT', url: '/account/updatePassword', description: '修改密码'
    }, {
      method: 'GET',
      url: '/account/checkPasswordIsRight',
      description: '验证密码是否正确',
      result: (urlMatches: any, options: RequestOptions) => {
        const param = options.params as HttpParams;
        const oldPassword = param.get('oldPassword');
        Assert.isString(oldPassword, 'oldPassword 不能为空');

        return oldPassword !== 'yunzhi';
      }
    }, {
      url: '/account/contactPhone/:id', method: 'GET', description: '联系人电话', result: () => {
        return 159 + (Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000).toString() + '9890';
      }
    }, {
      url: '/account/usernameExist', method: 'GET', result: (urlMatcher: any, options: RequestOptions): boolean => {
        const param = options.params as HttpParams;
        const username = param.get('username');
        return username === '0304210123';
      },
    }, {
      url: '/account/contactPhoneExist', method: 'GET', result: (urlMatcher: any, options: RequestOptions): boolean => {
        const param = options.params as HttpParams;
        const contactPhone = param.get('contactPhone');
        return contactPhone === '18184455760';
      },
    }, {
      method: 'GET', url: '/account/page', result: (urlMatcher: any, options: RequestOptions) => {
        const params = options.params as HttpParams;
        const page = +params.get('page');
        const size = +params.get('size');
        const name = params.get('name') ? params.get('name') : '';

        Assert.isInteger(page, 'page类型不正确');
        Assert.isInteger(size, 'size类型不正确');
        return generatePage<Account>(page, size, index => {
          return {
            id: randomNumber(30),
            wechatNum: randomString("weichat"),
            hasContainer: randomBoolean(),
            name: name ? randomString(name, 4) : randomString('', 4),
            username: randomString('', 6),
            password: randomString('', 6),
            roles: [
              {id: randomNumber(), key: 'ROLE_ADMIN', name: '管理员'}
            ] ,
            state: randomBoolean(),
            labelAddress: 'https://' + randomString('', 3),
            containerName: randomString('', 6),
            containerState: 0
          } as Account;
        });
      }
    }, {
      url: '/account/syncContainerState/:id',
      method: 'GET',
      result: (urlMatcher: any, options: RequestOptions): number => {
        return randomNumber(6);
      },
    }, {
      url: '/account/startContainerOfCurrentAccount',
      method: 'PUT',
      description: '启动容器',
      result: (urlMatcher: any, options: RequestOptions): number => {
        return randomNumber(6);
      },
    }, {
      url: '/account/createContainerOfCurrentAccount',
      method: 'PUT',
      description: '创建容器',
      result: (urlMatcher: any, options: RequestOptions): number => {
        return randomNumber(6);
      },
    }, {
      url: '/account/getAllAuditor',
      method: 'GET',
      description: '获取所有审计员',
      result: this.getUsers(10, 'auditor', [])
    },{
      url: '/account/getAllRoles',
      method: 'GET',
      description: '获取所有的角色',
      result: this.roles
    }
    ];
  }

  getUsers(size: number, name?: string, roles?: Role[]): Account[] {
    const users = new Array<Account>();

    for (let i = 0; i < size; i++) {
      const user = {
        id: i,
        wechatNum: randomString("weichat"),
        hasContainer: randomBoolean(),
        name: name ? randomString(name, 4) : randomString('', 4),
        username: randomString('', 6),
        password: randomString('', 6),
        roles: [
          {id: randomNumber(), key: 'ROLE_ADMIN', name: '管理员'}
        ] ,
        labelAddress: 'https://' + randomString('', 3),
      } as Account;
      users.push(user);
    }
    return users;
  }

  /**
   * 设置当前登录用户
   * @param user 用户
   */
  private setCurrentLoginUser(user: Account): void {
    localStorage.setItem(this.sessionKey, JSON.stringify(user));
  }
}
