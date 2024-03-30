import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {ApiPrefixAndMergeMapInterceptor} from '@yunzhi/ng-common';
import {Store} from '@tethys/store';
import {delay, of} from "rxjs";
declare var require: any

interface VersionState {
  version: string;
}

@Injectable({
  providedIn: 'root'
})
export class VersionService  extends Store<VersionState>  {

  static version(state: VersionState): string {
    return state.version;
  }

  constructor(private httpClient: HttpClient) {
    super({version: null})
  }

  checkoutVersion(): void {
    const headers = new HttpHeaders()
      .set('Cache-Control', 'no-cache')
      .set('Pragma', 'no-cache')
      .set(ApiPrefixAndMergeMapInterceptor.DONT_INTERCEPT_HEADER_KEY, 'true');

    // 给1秒延时，防止在刷新时出现js未请求完毕，但version.json却请求完毕的情况导致的重新刷新界面的情况
    of(null).pipe(delay(1000)).subscribe(() => {
      this.httpClient.get<{ version: string}>('version.json', {headers})
        .subscribe(data => {
          if(!this.checkVersionIsRight(data.version)) {
            this.httpClient.get('', {headers, responseType: 'text'})
              .subscribe(() => {
                location.reload();
              })
          }
        });
    });
  }

  private checkVersionIsRight(version: string): boolean {
    const config = require('../version.json');
    this.snapshot.version = config.version;
    this.next(this.snapshot);
    return version === config.version;
  }
}
