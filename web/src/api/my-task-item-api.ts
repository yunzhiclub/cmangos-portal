import { ApiInjector, MockApiInterface, RequestOptions } from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomBoolean, randomNumber, randomString} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {MyTaskItem} from "../entity/my-task-item";
import {getOneMyTask} from "./my-task-api";
import {getAnnotationList} from "./annotation-api";

export const getOneMyTaskItem = {
    id: randomNumber(10),
    bucket: randomString('桶', 10),
    myTask: getOneMyTask,
    beAnnotated: randomBoolean(),
    annotatedCount: randomNumber(10),
    prefix: randomString('', 10),
    annotations: getAnnotationList(),
    isShow: false
} as MyTaskItem;

export class MyTaskItemApi implements MockApiInterface {
    getInjectors(): ApiInjector[] {
        return [
            {
                method: 'GET',
                url: '/myTaskItem/getByIdMyTaskItem/:id',
                result: (urlMatcher: any, options: RequestOptions) => {
                    const params = options.params as HttpParams;
                    const page = 1;
                    const size = 10;

                    Assert.isInteger(page, 'page类型不正确');
                    Assert.isInteger(size, 'size类型不正确');
                    return generatePage<MyTaskItem>(page, size, index => {
                        return {
                            id: randomNumber(10),
                            bucket: randomString('桶', 10),
                            myTask: getOneMyTask,
                            beAnnotated: randomBoolean(),
                            annotatedCount: randomNumber(10),
                            prefix: randomString('', 10),
                            annotations: null,
                        } as MyTaskItem
                    });
                }
            },
        ];
    }
}
