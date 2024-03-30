import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {SelectStateComponent} from './select-state.component';
import {NzSelectModule} from 'ng-zorro-antd/select';
import {ReactiveFormsModule} from '@angular/forms';



@NgModule({
  declarations: [SelectStateComponent],
  imports: [
    CommonModule,
    NzSelectModule,
    ReactiveFormsModule
  ],
  exports: [SelectStateComponent]
})
export class SelectStateModule { }
