import {NgModule} from '@angular/core';
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {MockApiInterceptor} from "@yunzhi/ng-mock-api";
import {AccountApi} from "./account-api";
import {BucketApi} from './bucket-api';
import {MinioApi} from './minio.api';
import {MyTaskApi} from "./my-task-api";
import {TaskApi} from "./task-api";
import {SettingsApi} from './settings-api';
import {AnnotationApi} from "./annotation-api";
import {MyTaskItemApi} from "./my-task-item-api";
import { MyTaskReviewApi } from './my-task-review-api';

export const apis = [
    AccountApi,
    BucketApi,
    MinioApi,
    MyTaskApi,
    TaskApi,
    SettingsApi,
    AnnotationApi,
    MyTaskItemApi,
    MyTaskReviewApi
];

@NgModule({
    providers: [{
        provide: HTTP_INTERCEPTORS, multi: true, useClass: MockApiInterceptor.forRoot(apis)
    }]
})
export class ApiDemoModule {
}
