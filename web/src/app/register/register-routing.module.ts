import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RegisterComponent } from './register.component';
import { RegisterModule } from './register.module';


@NgModule({
  imports: [
    CommonModule,
    RegisterModule,
    RouterModule.forChild([{
      path: '',
      component: RegisterComponent
    }])
  ],
  exports: [RouterModule]
})
export class RegisterRoutingModule { }
