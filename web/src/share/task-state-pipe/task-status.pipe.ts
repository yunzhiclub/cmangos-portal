import { Pipe, PipeTransform } from '@angular/core';
import {DomSanitizer, SafeHtml} from "@angular/platform-browser";
import {YzStatusPipe} from '../yz-common/yz-status.pipe';
import {ContainerStates} from '../../entity/account';
import {YzStatusEnum} from '../yz-common/yz-status-enum';

// STATE_INIT = 0;         // 整理中
// STATE_TO_PUBLISH = 1;   // 待发布
// STATE_PUBLISHED = 2;    // 已发布
// STATE_CLAIMED = 3;      // 已领取
// STATE_ANNOTATING = 4;   // 标注中
// STATE_ANNOTATED = 5;    // 待审核
// STATE_APPROVING = 6;    // 审核中
// STATE_DONE = 7;         // 已完成
// STATE_PUSHED = 8;       // 已推送
// STATE_ARCHIVED = 9;      // 已归档
export const TaskStates = {
  init: {value: 0, description: "整理中", clazz: "primary"},
  to_publish: {value: 1, description: "待发布", clazz: "info"},
  published: {value: 2, description: "已发布", clazz: "success"},
  claimed: {value: 3, description: "已领取", clazz: "danger"},
  annotating: {value: 4, description: "标注中", clazz: "warning"},
  annotated: {value: 5, description: "待审核", clazz: "info"},
  approving: {value: 6, description: "审核中", clazz: "light"},
  done: {value: 7, description: "已完成", clazz: "dark"},
  downloaded: {value: 8, description: "已推送", clazz: "danger"},
  archived: {value: 9, description: "已归档", clazz: "dark"}
} as {[key in 'init' | 'to_publish' | 'published' | 'claimed' | 'annotating' | 'annotated' | 'approving' | 'done' | 'downloaded' | 'archived']: YzStatusEnum<number> }

@Pipe({
  name: 'taskStatus'
})
export class TaskStatusPipe extends YzStatusPipe implements PipeTransform  {
  constructor(domSanitizer: DomSanitizer) {
    super(domSanitizer, TaskStates);
  }
}
