import {NgModule} from '@angular/core';
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {MockApiInterceptor} from "@yunzhi/ng-mock-api";
import {UserApi} from "./user-api";
import {SettingsApi} from './settings-api';

export const apis = [
    UserApi,
    SettingsApi
];

@NgModule({
    providers: [{
        provide: HTTP_INTERCEPTORS, multi: true, useClass: MockApiInterceptor.forRoot(apis)
    }]
})
export class ApiDemoModule {
}
