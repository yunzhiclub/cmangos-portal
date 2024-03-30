import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {YzPageModule, YzSizeModule} from "@yunzhi/ng-common";

import { SettingsRoutingModule } from './settings-routing.module';
import { ListComponent } from './list/list.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatTooltipModule} from "@angular/material/tooltip";
import { EditComponent } from './edit/edit.component';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';


@NgModule({
  declarations: [
    ListComponent,
    EditComponent
  ],
  imports: [
    CommonModule,
    SettingsRoutingModule,
    YzSizeModule,
    YzPageModule,
    FormsModule,
    ReactiveFormsModule,
    MatTooltipModule,
    DialogEntryModule,
  ]
})
export class SettingsModule { }
