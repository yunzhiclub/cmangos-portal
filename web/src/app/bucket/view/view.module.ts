import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewComponent } from './view.component';
import {MinioObjectsIndexModule} from '../../minio-objects/index/index.module';



@NgModule({
  declarations: [
    ViewComponent
  ],
  imports: [
    CommonModule,
    MinioObjectsIndexModule
  ],
  exports: [ViewComponent]
})
export class ViewModule { }
