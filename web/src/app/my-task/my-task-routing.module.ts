import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {IndexComponent} from './index/index.component';
import {DialogEntryComponent} from 'src/common/dialog-entry/dialog-entry-component';
import {ViewComponent} from './view/view.component';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {AdminModule} from './admin/admin.module';
import {AdminViewModule} from './admin/admin-view/admin-view.module';

const routes: Routes = [
  {
    path: '',
    component: IndexComponent,
    children: [
      {
        path: 'view/:id',
        component: DialogEntryComponent,
        data: {
          component: ViewComponent,
          width: '100%'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes), DialogEntryModule],
  exports: [RouterModule]
})
export class MyTaskRoutingModule {
}
