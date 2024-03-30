import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountRoleStateComponent } from './account-role-state.component';
import {NzSelectModule} from "ng-zorro-antd/select";
import {ReactiveFormsModule} from "@angular/forms";



@NgModule({
  declarations: [
    AccountRoleStateComponent
  ],
  exports: [
    AccountRoleStateComponent
  ],
  imports: [
    CommonModule,
    NzSelectModule,
    ReactiveFormsModule
  ]
})
export class AccountRoleStateModule { }
