import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnnotatorSelectComponent } from './annotator-select.component';
import {NzSelectModule} from "ng-zorro-antd/select";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";



@NgModule({
  declarations: [
    AnnotatorSelectComponent
  ],
  exports: [
    AnnotatorSelectComponent
  ],
  imports: [
    CommonModule,
    NzSelectModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class AnnotatorSelectModule { }
