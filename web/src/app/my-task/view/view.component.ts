import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {takeUntil} from 'rxjs';
import {MyTask} from 'src/entity/my-task';
import {MyTaskService} from 'src/service/my-task.service';
import {BaseComponent} from 'src/share/base-component';
import {MyTaskItem} from '../../../entity/my-task-item';
import {Page} from '@yunzhi/ng-common';
import {environment} from '../../../environments/environment';
import {MyTaskItemService} from '../../../service/my-task-item.service';
import {AnnotationService} from '../../../service/annotation.service';

/**
 * 查看我的任务 组件
 */
@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.css']
})
export class ViewComponent extends BaseComponent implements OnInit {
  id: number;
  myTask: MyTask;
  param = {
    page: 0, size: environment.size
  };

  constructor(private myTaskItemService: MyTaskItemService,
              private myTaskService: MyTaskService,
              private router: Router,
              private annotationService: AnnotationService,
              private route: ActivatedRoute) {
    super()
  }

  ngOnInit(): void {
    this.myTaskService.select(MyTaskService.getById)
      .pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => this.myTask = data);
    // 获取我的任务Id
    this.route.params.subscribe(param => {
      this.id = +param['id'];
      this.reload();
    });
  }

  reload() {
    this.myTaskService.getById(this.id).subscribe();
  }

  toggleCollapse(id: number) {
    this.annotationService.getAllByMyTaskItemId(id).subscribe();
  }

  onChangeSize(size: number) {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number) {
    this.param.page = page;
    this.reload();
  }

  onClose() {
    this.router.navigate(['../../'], {relativeTo: this.route}).then();
  }
  onRefresh() {
    this.reload();
  }
}
