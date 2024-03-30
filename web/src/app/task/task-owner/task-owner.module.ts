import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskOwnerRoutingModule } from './task-owner-routing.module';
import { TaskOwnerComponent } from './task-owner.component';
import {MatTooltipModule} from "@angular/material/tooltip";
import {SharePipeModule} from "../../../share/share-pipe.module";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {DialogEntryModule} from "../../../common/dialog-entry/dialog-entry.module";
import {MinioObjectsSelectModule} from "../../minio-objects/minio-objects-select/minio-objects-select.module";
import {ReactiveFormsModule} from "@angular/forms";
import {NzModalModule} from "ng-zorro-antd/modal";


@NgModule({
  declarations: [
    TaskOwnerComponent
  ],
  imports: [
    CommonModule,
    TaskOwnerRoutingModule,
    MatTooltipModule,
    SharePipeModule,
    YzPageModule,
    YzSizeModule,
    DialogEntryModule,
    MinioObjectsSelectModule,
    ReactiveFormsModule,
    NzModalModule
  ]
})
export class TaskOwnerModule { }
