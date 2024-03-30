import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuComponent } from './menu.component';
import {RouterModule} from "@angular/router";
import {AuthorityModule} from '../../../share/authority/authority.module';



@NgModule({
  declarations: [
    MenuComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    AuthorityModule
  ],
  exports: [
    MenuComponent
  ]
})
export class MenuModule { }
