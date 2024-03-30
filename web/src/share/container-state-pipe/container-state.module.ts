import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ContainerStatePipe} from './container-state.pipe';



@NgModule({
  declarations: [
    ContainerStatePipe
  ],
  imports: [
    CommonModule
  ],
  exports: [
    ContainerStatePipe
  ]
})
export class ContainerStateModule { }
