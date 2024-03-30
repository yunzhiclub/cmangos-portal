import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PersonalCenterRoutingModule } from './personal-center-routing.module';
import { PersonalCenterComponent } from './personal-center.component';
import {ContainerStateModule} from '../../share/container-state-pipe/container-state.module';
import {SharePipeModule} from "../../share/share-pipe.module";
import { PasswordChangeComponent } from './password-change/password-change.component';
import {DialogEntryModule} from "../../common/dialog-entry/dialog-entry.module";
import {ReactiveFormsModule} from "@angular/forms";

/**
 * 个人中心模块
 */
@NgModule({
  declarations: [
    PersonalCenterComponent,
    PasswordChangeComponent
  ],
  imports: [
    CommonModule,
    PersonalCenterRoutingModule,
    ContainerStateModule,
    SharePipeModule,
    DialogEntryModule,
    ReactiveFormsModule
  ]
})
export class PersonalCenterModule { }
