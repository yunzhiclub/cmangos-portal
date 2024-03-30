import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexAnnotatorComponent } from './index-annotator.component';
import {IndexBaseModule} from '../list-bash/index-base.module';

@NgModule({
  declarations: [
    IndexAnnotatorComponent
  ],
  imports: [
    CommonModule,
    IndexBaseModule
  ],
  exports: [
    IndexAnnotatorComponent
  ]
})
export class IndexAnnotatorModule { }
