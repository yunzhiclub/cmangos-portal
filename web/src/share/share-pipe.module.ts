import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IsTrueOrFalsePipe } from './role-pipe/is-true-or-false.pipe';

@NgModule({
  declarations: [
    IsTrueOrFalsePipe
  ],
  exports: [
    IsTrueOrFalsePipe
  ],
  imports: [
    CommonModule
  ]
})
export class SharePipeModule { }
