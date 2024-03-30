import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BucketRoutingModule } from './bucket-routing.module';
import { IndexComponent } from './index/index.component';
import { YzPageModule, YzSizeModule } from '@yunzhi/ng-common';
import { AddComponent } from './add/add.component';
import { DialogEntryModule } from 'src/common/dialog-entry/dialog-entry.module';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MinioObjectsSelectModule } from '../minio-objects/minio-objects-select/minio-objects-select.module';
import { MatTooltipModule } from '@angular/material/tooltip';

/**
 * 桶 模块
 */
@NgModule({
  declarations: [
    IndexComponent,
    AddComponent
  ],
  imports: [
    CommonModule,
    BucketRoutingModule,
    YzSizeModule,
    YzPageModule,
    DialogEntryModule,
    ReactiveFormsModule,
    RouterModule,
    MinioObjectsSelectModule,
    MatTooltipModule,
  ]
})
export class BucketModule { }
