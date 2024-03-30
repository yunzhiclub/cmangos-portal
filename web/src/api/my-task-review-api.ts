import {HttpParams} from "@angular/common/http";
import {generatePage} from "@yunzhi/ng-common";
import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {Assert, randomNumber, randomString} from "@yunzhi/utils";
import {Account} from "src/entity/account";
import {MyTask} from "src/entity/my-task";
import {MyTaskReview} from "src/entity/my-task-review";

/**
 * 任务审核 mockAPI
 */
export class MyTaskReviewApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: "/myTaskReview/page",
        description: '任务审核记录',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = 1;
          const size = 10;

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<MyTaskReview>(page, size, index => {
            return {
              id: index + 1,
              account: {
                id: 1,
                name: randomString('张三', 2)
              } as Account,
              submitUser: {
                id: randomNumber(100),
                name: randomString('user', 2)
              },
              state: randomNumber(5),
              myTask: {
                id: randomNumber(),
                name: randomString("对AB文件进行标注", 3)
              } as MyTask,
              correctCount: randomNumber(10)
            } as MyTaskReview;
          });
        }
      }
    ];
  }
}
