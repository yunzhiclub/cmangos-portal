import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyTaskSelectStateComponent } from './my-task-select-state.component';
import {NzSelectModule} from "ng-zorro-antd/select";
import {ReactiveFormsModule} from "@angular/forms";
import {BaseSelectModule} from "../../../share/component/base-select/base-select.module";



@NgModule({
  declarations: [
    MyTaskSelectStateComponent
  ],
  exports: [
    MyTaskSelectStateComponent
  ],
  imports: [
    CommonModule,
    NzSelectModule,
    ReactiveFormsModule
  ]
})
export class MyTaskSelectStateModule { }
