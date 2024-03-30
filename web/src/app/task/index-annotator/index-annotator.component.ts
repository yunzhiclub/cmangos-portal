import { Component } from '@angular/core';
import {takeUntil} from 'rxjs';
import {Assert} from '@yunzhi/utils';
import {BaseComponent} from '../../../share/base-component';
import {TaskService} from '../../../service/task.service';
import {AccountService} from '../../../service/account.service';
import {MyTaskService} from '../../../service/my-task.service';

@Component({
  selector: 'app-index-annotator',
  templateUrl: './index-annotator.component.html',
  styleUrls: ['./index-annotator.component.css']
})
export class IndexAnnotatorComponent extends BaseComponent {
  dataSource = this.taskService.select(TaskService.pageData);

  constructor(private taskService: TaskService) {
    super();
  }

  onReload(param: { page: number, size: number, prefix?: string, state?: number, form: 'annotator' | 'owner', sort?: string} ) {
    this.taskService.pageAction({...param, ...{onlyShowPublished: true}});
  }
}
