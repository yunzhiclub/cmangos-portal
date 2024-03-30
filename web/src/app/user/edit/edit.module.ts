import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {EditComponent} from "./edit.component";
import {UserRoleStateModule} from "../user-roles-state/user-role-state.module";
import {YzFormValidatorModule} from "../../../share/directive/yz-form-validator/yz-form-validator.module";

@NgModule({
  declarations: [
    EditComponent,
  ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        UserRoleStateModule,
        YzFormValidatorModule
    ],
  exports: [
    EditComponent
  ]
})
export class EditModule {
}
