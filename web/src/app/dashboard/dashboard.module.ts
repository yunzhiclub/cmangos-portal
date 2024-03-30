import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard.component';
import { SharePipeModule } from 'src/share/share-pipe.module';
import {NzCardModule} from "ng-zorro-antd/card";
import {MatTooltipModule} from "@angular/material/tooltip";
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";
import {AuthorityModule} from "../../share/authority/authority.module";

/**
 * 首页
 */
@NgModule({
  declarations: [ DashboardComponent],
    imports: [
        CommonModule,
        DashboardRoutingModule,
        ReactiveFormsModule,
        SharePipeModule,
        NzCardModule,
        MatTooltipModule,
        YzPageModule,
        YzSizeModule,
        AuthorityModule
    ]
})
export class DashboardModule { }
