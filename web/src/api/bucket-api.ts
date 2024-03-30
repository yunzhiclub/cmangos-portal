import {HttpParams} from '@angular/common/http';
import {generatePage} from '@yunzhi/ng-common';
import {ApiInjector, MockApiInterface, RequestOptions} from '@yunzhi/ng-mock-api';
import {Assert, randomNumber, randomString} from '@yunzhi/utils';
import {Bucket} from 'src/entity/bucket';

export class BucketApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/bucket/page',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = 5;
          const size = 10;

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<Bucket>(page, size, index => {
            return {
              id: randomNumber(10),
              name: randomString('桶'),
              createTime: new Date().getTime()
            } as Bucket;
          });
        }
      },
      {
        url: '/bucket/getAllBucket',
        method: 'GET',
        description: '获取所有的bucket',
        result: (urlMatch: string[], options: RequestOptions) => {
          const param = options.params as HttpParams;
          return [
            {
              id: 1,
              name: '桶1'
            }, {
              id: 2,
              name: '桶2'
            }, {
              id: 3,
              name: '桶3'
            }
          ];
        }
      },
      {
        method: 'POST',
        url: '/bucket',
        description: '添加桶',
        result: (urlMather: string[], options: {body: {name: string}}) => {
          const name = options.body.name
          return {
            id: randomNumber(20),
            name,
            createTime: new Date().getTime()
          } as Bucket;
        }
      },
    ]
  }
}
