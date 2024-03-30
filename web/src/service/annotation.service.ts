import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, of, tap} from 'rxjs';
import {Annotation} from '../entity/Annotation';
import {Action, Store} from '@tethys/store';
import {MyTaskItem} from '../entity/my-task-item';
import * as _ from 'lodash';
import {MyTaskService} from './my-task.service';
import {MyTaskReviewService} from './my-task-review.service';
import {MyTask} from '../entity/my-task';

interface AnnotationStore {
}

@Injectable({
  providedIn: 'root'
})
export class AnnotationService extends Store<AnnotationStore> {

  constructor(private httpClient: HttpClient,
              private myTaskReviewService: MyTaskReviewService,
              private myTaskService: MyTaskService) {
    super({})
  }

  /**
   * 根据myTaskItem id 获取关联annotation
   */
  @Action()
  getAllByMyTaskItemId(myTaskItemId: number): Observable<Annotation[]> {
    const taskState = this.myTaskService.getState();
    return this.httpClient.get<Annotation[]>(`/annotation/getAllByMyTaskItemId/${myTaskItemId}`).pipe(tap(value => {
      if (taskState.getById && Array.isArray(taskState.getById.items)) {
        const myTaskItem = _.find(taskState.getById.items, {id: myTaskItemId}) as MyTaskItem;
        if (myTaskItem) {
          this.myTaskService.next(taskState);
        }
      }
    }))
  }

  @Action()
  deleteFault(id: number): Observable<void> {
    return this.httpClient.delete<void>(`/annotation/fault/${id}`)
      .pipe(tap(() => {
        const taskState = this.myTaskService.getState();
        this.updateState(taskState.getById, id);
        this.myTaskService.next(taskState);

        const myTaskReviewState = this.myTaskReviewService.getState();
        this.updateState(myTaskReviewState.getById?.myTask, id);
        this.myTaskReviewService.next(myTaskReviewState);
      }))
  }

  private updateState(myTask: MyTask, annotationId: number) {
    if (Array.isArray(myTask?.items)) {
      myTask.items.forEach(item => {
        if (Array.isArray(item.annotations)) {
          item.annotations = item.annotations.filter(annotation => annotation.id !== annotationId);
        }
      })
    }
  }
}
