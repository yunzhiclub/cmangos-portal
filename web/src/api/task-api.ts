import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomBoolean, randomNumber, randomString} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {Task} from "../entity/task";
import {Account} from "../entity/account";
import { method } from "lodash";

/**
 * 任务列表 MockApi
 */
export class TaskApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/task/page',
        description: '任务列表',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = 5;
          const size = 10;

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');

          return generatePage<Task>(page, size, index => {
            const resolveState =  randomBoolean();
            return {
              id: randomNumber(10),
              serialNumber: index + 1,
              prefix: randomString('标注abc文件的照片照片'),
              createTime: new Date().getTime(),
              state: randomNumber(10),
              collectionTime: resolveState ? new Date().getTime() + 10000 : null,
              expirationTime: resolveState ? new Date().getTime() + 30000 : null,
              receiver: {
                username: randomString('张三', 2),
              } as Account,
              controls: randomNumber(3),
            } as Task;
          });
        }
      },
      {
        url: '/task/claimOfCurrentAccount/:id',
        description: "领取任务",
        method: 'PUT',
        result: (urlMatcher: any, request:RequestOptions) => {
          return randomBoolean();
        }
      },
      {
        url: '/task/updataState/:id',
        description: "更新任务状态",
        method: 'PUT',
        result: (urlMatcher: any, request:RequestOptions) => {
          const id = +urlMatcher[1];
          return {
            id: id,
            state: 3
          } as Task;
        }
      }
    ];
  };
}
