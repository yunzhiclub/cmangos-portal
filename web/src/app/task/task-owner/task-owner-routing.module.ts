import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {TaskOwnerComponent} from "./task-owner.component";

const routes: Routes = [
  {
    path: '',
    component: TaskOwnerComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaskOwnerRoutingModule { }
