import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomNumber, randomString, randomTimestamp} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {MyTask} from "../entity/my-task";
import {MyTaskItem} from "../entity/my-task-item";

export const getOneMyTask = {
  id: randomNumber(10),
  state: randomNumber(4),
  name: randomString('标注abc文件的照片照片', 5),
  createTime: randomTimestamp(randomNumber(30)),
  labeledImgNum: 15,
  checkedImgNum: 0,
  totalImgNum: 15,
  labeledPerNum: 20,
  checkedPerNum: 0,
} as MyTask;

export class MyTaskApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/myTask/page',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = 5;
          const size = 10;

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<MyTask>(page, size, index => {
            return getOneMyTask as MyTask
          });
        }
      },
      {
        url: '/myTask/pushTask',
        method: 'PUT',
        result: (urlMatch: string[], options: { body: { id: number } }) => {
          const id = options.body.id;
          return getOneMyTask as MyTask
        }
      },
      {
        method: 'GET',
        url: '/myTask/getDoingTaskCount',
        description: '根据当前登录用户获取未完成的任务的数量',
        result: (urlMatcher: any, options: RequestOptions) => {
          const id = +urlMatcher[1];
          return Math.floor(Math.random() * (11 - 6 + 1) + 6);
        }
      },
      {
        method: 'GET',
        url: '/myTask/:id',
        description: '根据我的任务id, 查看任务详情',
        result: (urlMatcher: any, options: RequestOptions) => {
          const id = +urlMatcher[1];
          const result = [] as MyTaskItem[];
          for (let i = 0; i < 20; i++) {
            result.push({
              annotatedCount: randomNumber(10),
              prefix: randomString('', 10),
              myTask: getOneMyTask as MyTask
            } as MyTaskItem)
          }
          return {
            id,
            items: result
          } as MyTask;
        }
      },
    ];
  }
}
