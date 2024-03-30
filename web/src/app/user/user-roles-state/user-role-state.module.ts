import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoleStateComponent } from './user-role-state.component';
import {NzSelectModule} from "ng-zorro-antd/select";
import {ReactiveFormsModule} from "@angular/forms";



@NgModule({
  declarations: [
    UserRoleStateComponent
  ],
  exports: [
    UserRoleStateComponent
  ],
  imports: [
    CommonModule,
    NzSelectModule,
    ReactiveFormsModule
  ]
})
export class UserRoleStateModule { }
