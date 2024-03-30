import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminComponent } from './admin.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {SharePipeModule} from '../../../share/share-pipe.module';
import {MatTooltipModule} from '@angular/material/tooltip';
import {RouterModule} from '@angular/router';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ReviewStateSelectModule} from "../../my-task-review/review-state-select/review-state-select.module";
import {ReviewAccountSelectModule} from "../../my-task-review/review-account-select/review-account-select-module";
import {AnnotatorSelectModule} from "../annotator-select/annotator-select.module";
import {MyTaskSelectStateModule} from "../my-task-select-state/my-task-select-state.module";
@NgModule({
  declarations: [
    AdminComponent
  ],
  imports: [
    CommonModule,
    YzSizeModule,
    YzPageModule,
    SharePipeModule,
    MatTooltipModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    ReviewStateSelectModule,
    ReviewAccountSelectModule,
    AnnotatorSelectModule,
    MyTaskSelectStateModule
  ],
  exports: [
    AdminComponent,
  ]
})
export class AdminModule { }
