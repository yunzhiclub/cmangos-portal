import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { YzFormValidatorDirective } from './yz-form-validator.directive';



@NgModule({
  declarations: [


    YzFormValidatorDirective
  ],
  exports: [
    YzFormValidatorDirective
  ],
  imports: [
    CommonModule
  ]
})
export class YzFormValidatorModule { }
