import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MinioObjectsIndexModule } from './index/index.module';


@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild([]),
    MinioObjectsIndexModule
  ]
})
export class MinioObjectsModule { }
