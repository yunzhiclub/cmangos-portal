import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Action, Store} from '@tethys/store';
import {Page} from '@yunzhi/ng-common';
import {Assert} from '@yunzhi/utils';
import {Observable, tap} from 'rxjs';
import {Bucket} from 'src/entity/bucket';

/**
 * 桶 管理存储状态
 */
interface BucketState {
  pageData: Page<Bucket>;
  httpParams: { size: number, page: number },
  getById: Bucket;
  getAllBuckets: Bucket[],
  bucketName: string;
}

/**桶 服务 */
@Injectable({
  providedIn: 'root'
})
export class BucketService extends Store<BucketState> {

  static pageData(state: BucketState): Page<Bucket> {
    return state.pageData;
  }

  static getAllBuckets(state: BucketState): Bucket[] {
    return state.getAllBuckets;
  }

  constructor(private httpClient: HttpClient) {
    super({
      pageData: new Page<Bucket>(),
      httpParams: {size: 0, page: 0},
      getById: {} as Bucket,
      getAllBuckets: [] as Bucket[],
      bucketName: undefined
    })
  }

  @Action()
  addAction(bucket: { name: string }): Observable<Bucket> {
    // 断言
    bucket = bucket as Bucket;
    return this.httpClient.post<Bucket>('/bucket', {name: bucket.name}).pipe(tap(data => {
      const state = this.getState();

      state.pageData.content.unshift(data);
      // this.next(state);
      // this.pageAction(state.httpParams);
    }));
  }

  @Action()
  pageAction(payload: { page: number, size: number }): Observable<Page<Bucket>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');

    //获取state快照
    const state = this.snapshot;
    state.httpParams = payload;
    return this.httpClient.get<Page<Bucket>>('/bucket/page', {params: payload})
      .pipe(
        tap(data => {
          state.pageData = data as Page<Bucket>;
          this.next(state);
        }),
      );
  }

  @Action()
  getAllBuckets(): Observable<Bucket[]> {
    return this.httpClient.get<Bucket[]>(`/bucket/getAllBucket`).pipe(tap(data => {
      const state = this.getState();
      state.getAllBuckets = data as Bucket[];
      this.next(state);
    }))
  }

  @Action()
  setCurrentBucketName(value: string): void {
    const state = this.getState();
    state.bucketName = value;
    this.next(state);
  }

  @Action()
  init(bucket: string): Observable<void> {
    return this.httpClient.put<void>(`/bucket/init/${bucket}`, {});
  }
}
