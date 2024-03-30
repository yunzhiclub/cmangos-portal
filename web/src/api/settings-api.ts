import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomNumber, randomString} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
/**
 * 系统配置mockApi
 **/

import { MockApiInterceptor } from "@yunzhi/ng-mock-api";
import { Settings } from "src/entity/settings";

export class SettingsApi implements MockApiInterface {

    getInjectors(): ApiInjector[] {
      return [
        {
          method: 'GET',  
          url: '/settings/page',
          description: '任务列表',
          result: (urlMatch: any, options: RequestOptions) => {
            const params = options.params as HttpParams;
            const page = 5;
            const size = 10;

            Assert.isInteger(page, 'page类型不正确');
            Assert.isInteger(size, 'size类型不正确');

            return generatePage<Settings>(page, size, index => {
              return {
                id: index + 1,
                key: randomString("abc", 3),
                value: randomString("Abc", 3),
                descripton: randomString("系统设置", 2)
              } as Settings;
            });
          }
        },
        {
          method: 'GET',
          url: '/settings/:id',
          description: '编辑配置',
          result: (urlMatch: string) => {
            const id = urlMatch ? +urlMatch[1] : randomNumber(20);
            return {
              id,
              key: randomString('abc', 3),
              value: randomString('ABC', 3),
              descripton: randomString('描述asdfasf', 2)
            } as Settings;
          }
        },
        {
          method: 'PUT',
          url: '/settings/:id',
          result: (urlMatch: string, options: RequestOptions) => {
            const id = urlMatch ? +urlMatch[1] : randomNumber();
            const body = options.body as Settings;
            Assert.isNotNullOrUndefined(body);
  
            return {
              id,
              key: body.key,
              value: body.value,
              descripton: body.descripton,
            } as Settings;
          }
        },
      ];
  };
}
