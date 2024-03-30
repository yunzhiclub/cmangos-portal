import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {IndexAnnotatorComponent} from './index-annotator/index-annotator.component';

const routes: Routes = [
  {
    path: '',
    component: IndexAnnotatorComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaskRoutingModule { }
