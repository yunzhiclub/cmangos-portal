import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MyTaskRoutingModule } from './my-task-routing.module';
import { IndexComponent } from './index/index.component';
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import { ViewComponent } from './view/view.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SharePipeModule } from 'src/share/share-pipe.module';
import {MyTaskSelectStateModule} from "./my-task-select-state/my-task-select-state.module";
import {BaseSelectModule} from "../../share/component/base-select/base-select.module";

/**
 * 我的任务模块
 */
@NgModule({
  declarations: [
    IndexComponent,
    ViewComponent
  ],
    imports: [
      CommonModule,
      MyTaskRoutingModule,
      YzSizeModule,
      YzPageModule,
      FormsModule,
      ReactiveFormsModule,
      SharePipeModule,
      MatTooltipModule,
      MyTaskSelectStateModule,
      BaseSelectModule
    ],
})
export class MyTaskModule { }
