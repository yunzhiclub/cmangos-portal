import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnnotationStatesPipe } from './annotation-states.pipe';



@NgModule({
  declarations: [
    AnnotationStatesPipe
  ],
  imports: [
    CommonModule
  ],
  exports: [
    AnnotationStatesPipe
  ]
})
export class AnnotationStatesModule { }
