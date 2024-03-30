import { NgModule } from '@angular/core';
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {MockApiInterceptor} from "@yunzhi/ng-mock-api";
import {apis} from "./api.demo.module";
import {
  ApiPrefixAndMergeMapInterceptor, HttpErrorInterceptor,
  LoadingInterceptor,
  NullOrUndefinedOrEmptyInterceptor,
  Prevent401Popup, XAuthTokenInterceptor
} from "@yunzhi/ng-common";
import { environment } from 'src/environments/environment';
import { MiddlewareInterceptor } from 'src/interceptor/middleware.interceptor';


@NgModule({
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ApiPrefixAndMergeMapInterceptor.forRoot({api: environment.apiUrl}),
      multi: true
    }, {
      provide: HTTP_INTERCEPTORS,
      useClass: NullOrUndefinedOrEmptyInterceptor,
      multi: true
    }, {
      provide: HTTP_INTERCEPTORS,
      useClass: Prevent401Popup,
      multi: true
    }, {
      provide: HTTP_INTERCEPTORS,
      useClass: LoadingInterceptor,
      multi: true
    }, {
      provide: HTTP_INTERCEPTORS,
      useClass: XAuthTokenInterceptor,
      multi: true
    }, {
      provide: HTTP_INTERCEPTORS,
      multi: true,
      useClass: MiddlewareInterceptor
    },
    {
      provide: HTTP_INTERCEPTORS,
      multi: true,
      useClass: HttpErrorInterceptor
    },
    MockApiInterceptor.forRoot(apis)
  ]
})
export class ApiProModule { }
