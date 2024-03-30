import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyTaskStatePipe } from './role-pipe/my-task-state-pipe';
import { IsTrueOrFalsePipe } from './role-pipe/is-true-or-false.pipe';
import { TaskStatusPipe } from './task-state-pipe/task-status.pipe';
import {ContainerStateModule} from './container-state-pipe/container-state.module';
import { MyTaskReviewStatePipe } from './my-task-review-state/my-task-review-state.pipe';
import {MyTaskReviewStateModule} from './my-task-review-state/my-task-review-state.module';
import {AnnotationStatesModule} from './annotation-states/annotation-states.module';
import {AnnotationStatesPipe} from './annotation-states/annotation-states.pipe';

@NgModule({
  declarations: [
    MyTaskStatePipe,
    IsTrueOrFalsePipe,
    TaskStatusPipe
  ],
  exports: [
    MyTaskStatePipe,
    IsTrueOrFalsePipe,
    TaskStatusPipe,
    ContainerStateModule,
    MyTaskReviewStatePipe,
    AnnotationStatesPipe
  ],
  imports: [
    CommonModule,
    ContainerStateModule,
    MyTaskReviewStateModule,
    AnnotationStatesModule
  ]
})
export class SharePipeModule { }
