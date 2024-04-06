import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './register.component';
import { ReactiveFormsModule } from '@angular/forms';
import {YzFormValidatorModule} from "../../share/directive/yz-form-validator/yz-form-validator.module";

@NgModule({
  declarations: [
    RegisterComponent
  ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        YzFormValidatorModule
    ],
  exports: [
    RegisterComponent
  ]
})
export class RegisterModule { }
