import { Page } from '@yunzhi/ng-common';
import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from './list/list.component';
import { EditComponent } from './edit/edit.component';
import {DialogEntryComponent} from '../../common/dialog-entry/dialog-entry-component';

const routes: Routes = [
  {
    path: '',
    component: ListComponent,
    children: [
      {
        path: 'edit/:id',
        component: DialogEntryComponent,
        data: {
          component: EditComponent,
          width: '800px',
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule { }
