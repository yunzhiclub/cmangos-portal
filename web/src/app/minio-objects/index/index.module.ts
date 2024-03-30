import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index.component';
import {HeaderOperatorModule} from './header-operater/header-operator.module';
import {ReactiveFormsModule} from "@angular/forms";



@NgModule({
  declarations: [
    IndexComponent
  ],
    imports: [
        CommonModule,
        HeaderOperatorModule,
        ReactiveFormsModule
    ],
  exports: [
    IndexComponent
  ]
})
export class MinioObjectsIndexModule { }
