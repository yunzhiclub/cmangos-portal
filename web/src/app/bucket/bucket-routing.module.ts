import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexComponent } from './index/index.component';
import {DialogEntryComponent} from "../../common/dialog-entry/dialog-entry-component";
import { AddComponent } from './add/add.component';
import { ViewModule } from './view/view.module';
import { ViewComponent } from './view/view.component';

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
      }
    ]
  },
  {
    path: ':bucketName',
    component: ViewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes),
  ViewModule],
  exports: [RouterModule]
})
export class BucketRoutingModule { }
