import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {IndexModule} from './index/index.module';
import {IndexComponent} from './index/index.component';
import {AddModule} from './add/add.module';
import {AddComponent} from './add/add.component';
import {EditComponent} from "./edit/edit.component";
import {DialogEntryComponent} from "../../common/dialog-entry/dialog-entry-component";
import {DialogEntryModule} from "../../common/dialog-entry/dialog-entry.module";
import {EditModule} from "./edit/edit.module";

const routes: Routes = [
  {
    path: '',
    component: IndexComponent,
    children: [
      {
        path: 'add',
        component: DialogEntryComponent,
        data: {
          component: AddComponent
        }
      },
      {
        path: 'edit/:id',
        component: DialogEntryComponent,
        data: {
          component: EditComponent
        }
      }
    ]
  },
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    IndexModule,
    DialogEntryModule,
    EditModule,
    AddModule]
})
export class AccountRoutingModule {
}
