import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index.component';
import {RouterModule} from "@angular/router";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NzSwitchModule} from "ng-zorro-antd/switch";
import { MatTooltipModule } from '@angular/material/tooltip';
import { SharePipeModule } from 'src/share/share-pipe.module';

@NgModule({
  declarations: [
    IndexComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    YzPageModule,
    YzSizeModule,
    FormsModule,
    ReactiveFormsModule,
    NzSwitchModule,
    SharePipeModule,
    MatTooltipModule,
  ],
  exports: [
    IndexComponent
  ]
})
export class IndexModule { }
