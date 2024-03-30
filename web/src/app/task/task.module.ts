import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskRoutingModule } from './task-routing.module';
import {NzSelectModule} from "ng-zorro-antd/select";
import {IndexAnnotatorModule} from './index-annotator/index-annotator.module';

/**
 * 任务模块
 */
@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    TaskRoutingModule,
    IndexAnnotatorModule,
    NzSelectModule
  ]
})
export class TaskModule { }
