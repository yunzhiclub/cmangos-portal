import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {tap} from 'rxjs/operators';
import {MinioObject} from '../entity/minio-object';
import {Action, Store} from '@tethys/store';


interface MinioState {
  images: MinioObject[],
  getAllBuckets: MinioObject[],
  showImageOnly: boolean,
}

@Injectable({
  providedIn: 'root'
})
export class MinioService extends Store<MinioState> {

  static getImages(status: MinioState): MinioObject[] {
    return status.images;
  }

  static showImageOnly(status: MinioState): boolean {
    return status.showImageOnly;
  }

  constructor(private HttpClient: HttpClient) {
    super({
      images: [],
      getAllBuckets: [],
      showImageOnly: true
    });
  }

  @Action()
  public getImages(bucketName: string, prefix: string): Observable<MinioObject[]> {
    return this.HttpClient.post<MinioObject[]>(`/minio/getAllImagesByBucketName/${bucketName}`, {prefix})
      .pipe(tap(data => {
        this.snapshot.images = data;
        this.next(this.snapshot)
      }));
  }

  @Action()
  public deleteObjectsByBucketName(bucketName: string, prefixes: string[]): Observable<void> {
    return this.HttpClient.delete<void>(`/minio/deleteObjects/${bucketName}`, {body: {prefixes}})
      .pipe(tap(() => {
        const objects = this.snapshot.images;
        this.snapshot.images = objects.filter(o => !prefixes.includes(o.name));
        this.next(this.snapshot);
      }))
  }

  @Action()
  getAllBuckets(): Observable<MinioObject[]> {
    return this.HttpClient.get<MinioObject[]>(`/minio/getAllBuckets`).pipe(tap(data => {
      const state = this.getState();
      state.getAllBuckets = data as MinioObject[];
      this.next(state);
    }))
  }

  @Action()
  toggleOnShowImageOnly() {
    const state = this.getState();
    state.showImageOnly = !state.showImageOnly;
    this.next(state);
  }
}
