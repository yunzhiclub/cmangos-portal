import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AddComponent} from './add.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {UserRoleStateModule} from "../user-roles-state/user-role-state.module";

@NgModule({
  declarations: [
    AddComponent,
  ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        UserRoleStateModule
    ],
  exports: [
    AddComponent
  ]
})
export class AddModule {
}
