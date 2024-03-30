import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PersonalCenterComponent} from './personal-center.component';
import {DialogEntryComponent} from "../../common/dialog-entry/dialog-entry-component";
import {PasswordChangeComponent} from "./password-change/password-change.component";

const routes: Routes = [{
  path: '',
  component: PersonalCenterComponent,
  children: [
    {
      path: 'changePassword',
      component: DialogEntryComponent,
      data: {
        component: PasswordChangeComponent
      }
    }
  ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PersonalCenterRoutingModule {
}
