import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexComponent } from './index/index.component';
import { ViewModule } from './view/view.module';
import { ViewComponent } from './view/view.component';
import { DialogEntryComponent } from '../../common/dialog-entry/dialog-entry-component';
import { DialogEntryModule } from '../../common/dialog-entry/dialog-entry.module';

const routes: Routes = [
  {
    path: '',
    component: IndexComponent,
    children: [
      {
        path: ':id',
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
  imports: [RouterModule.forChild(routes),
    ViewModule,
    DialogEntryModule],
  exports: [RouterModule]
})
export class MyTaskReviewRoutingModule { }
