import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {MyTaskReviewRoutingModule} from './my-task-review-routing.module';
import {IndexComponent} from './index/index.component';
import {SharePipeModule} from 'src/share/share-pipe.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {MatTooltipModule} from '@angular/material/tooltip';
import {ReviewAccountSelectModule} from "./review-account-select/review-account-select-module";
import {ReviewStateSelectModule} from "./review-state-select/review-state-select.module";

/**
 * 任务审核模块
 */
@NgModule({
  declarations: [
    IndexComponent,
  ],
  imports: [
    CommonModule,
    MyTaskReviewRoutingModule,
    SharePipeModule,
    YzSizeModule,
    YzPageModule,
    FormsModule,
    MatTooltipModule,
    ReactiveFormsModule,
    ReviewAccountSelectModule,
    ReviewStateSelectModule,
  ]
})
export class MyTaskReviewModule {
}
