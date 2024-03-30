import {NgModule} from "@angular/core";
import {RouterModule, Routes} from "@angular/router";
import {DialogEntryModule} from "../../../common/dialog-entry/dialog-entry.module";
import {AdminViewModule} from "./admin-view/admin-view.module";
import {AdminModule} from "./admin.module";
import {AdminComponent} from "./admin.component";
import {DialogEntryComponent} from "../../../common/dialog-entry/dialog-entry-component";
import {AdminViewComponent} from "./admin-view/admin-view.component";

const routes: Routes = [
   {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: ':id',
        component: DialogEntryComponent,
        data: {
          component: AdminViewComponent,
          width: '100%'
        }
      }
    ]
  }
]

@NgModule({
  imports: [RouterModule.forChild(routes), DialogEntryModule, AdminViewModule, AdminModule],
  exports: [RouterModule]
})
export class AdminRoutingModule {
}
