import { Pipe, PipeTransform } from '@angular/core';
import {YzStatusPipe} from '../yz-common/yz-status.pipe';
import {DomSanitizer} from '@angular/platform-browser';
import {MyTaskReviewStates} from '../../entity/my-task-review';

/**
 * 任务审核状态
 */
@Pipe({
  name: 'myTaskReviewState'
})
export class MyTaskReviewStatePipe extends YzStatusPipe implements PipeTransform  {
  constructor(domSanitizer: DomSanitizer) {
    super(domSanitizer, MyTaskReviewStates);
  }
}
