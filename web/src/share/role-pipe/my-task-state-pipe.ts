import {Pipe, PipeTransform} from "@angular/core";
import {DomSanitizer} from "@angular/platform-browser";
import {YzStatusPipe} from '../yz-common/yz-status.pipe';
import {MyTaskStates} from '../../entity/my-task';

/**
 * 我的任务状态 管道
 */
@Pipe({
  name: 'myTaskStatePipe'
})
export class MyTaskStatePipe  extends YzStatusPipe implements PipeTransform  {
  constructor(domSanitizer: DomSanitizer) {
    super(domSanitizer, MyTaskStates);
  }
}
