import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IndexBaseComponent} from './index-base.component';
import {RouterModule} from '@angular/router';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {SharePipeModule} from '../../../share/share-pipe.module';
import {SelectStateComponent} from '../select-state/select-state.component';
import {MatTooltipModule} from '@angular/material/tooltip';
import {NzSelectModule} from 'ng-zorro-antd/select';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SelectStateModule} from '../select-state/select-state.module';

@NgModule({
  declarations: [IndexBaseComponent],
  imports: [
    CommonModule,
    RouterModule,
    YzSizeModule,
    YzPageModule,
    SharePipeModule,
    MatTooltipModule,
    ReactiveFormsModule,
    FormsModule,
    SelectStateModule
  ],
  exports: [
    IndexBaseComponent
  ]
})
export class IndexBaseModule { }
