import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {RouterLink} from "@angular/router";
import {EditComponent} from "./edit.component";
import {AccountRoleStateModule} from "../account-roles-state/account-role-state.module";
import {YzFormValidatorModule} from "../../../share/directive/yz-form-validator/yz-form-validator.module";

@NgModule({
  declarations: [
    EditComponent,
  ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterLink,
        AccountRoleStateModule,
        YzFormValidatorModule
    ],
  exports: [
    EditComponent
  ]
})
export class EditModule {
}
