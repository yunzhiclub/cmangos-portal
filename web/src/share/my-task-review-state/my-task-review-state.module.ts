import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MyTaskReviewStatePipe} from './my-task-review-state.pipe';


@NgModule({
  declarations: [MyTaskReviewStatePipe],
  imports: [
    CommonModule
  ],
  exports: [MyTaskReviewStatePipe]
})
export class MyTaskReviewStateModule { }
