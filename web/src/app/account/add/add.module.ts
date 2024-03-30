import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AddComponent} from './add.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {RouterLink} from "@angular/router";
import {AccountRoleStateModule} from "../account-roles-state/account-role-state.module";

@NgModule({
  declarations: [
    AddComponent,
  ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterLink,
        AccountRoleStateModule
    ],
  exports: [
    AddComponent
  ]
})
export class AddModule {
}
