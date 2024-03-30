import {CommonService} from './../../../service/common.service';
import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {BaseComponent} from "../../../share/base-component";
import {Page} from "@yunzhi/ng-common";
import {environment} from "../../../environments/environment";
import {filter, of, Observable, takeUntil, tap} from 'rxjs';
import {TaskService} from "../../../service/task.service";
import {Task} from '../../../entity/task';
import {FormControl, FormGroup} from "@angular/forms";
import {AccountService} from "../../../service/account.service";
import {Account} from "../../../entity/account";
import {MyTaskService} from "../../../service/my-task.service";
import {TaskStates} from 'src/share/task-state-pipe/task-status.pipe';

/**
 * 任务列表  index
 */
@Component({
  selector: 'app-task-index-base',
  templateUrl: './index-base.component.html',
  styleUrls: ['./index-base.component.css']
})
export class IndexBaseComponent extends BaseComponent implements OnInit {

  pageData = new Page<Task>();

  formGroup = new FormGroup({
    prefix: new FormControl<string>(''),
    state: new FormControl<number>(TaskStates.published.value),
  })

  @Input()
  dataSource: Observable<Page<Task>> = of(null);

  @Output()
  beReload = new EventEmitter<{ page: number, size: number, prefix?: string, state?: number, form: 'annotator' | 'owner', sort?: string }>();

  @Input()
  showClaimTask = false;

  // 未完成任务的数量
  undoneTaskNumber: number;

  taskStates = TaskStates;

  account: Account;

  param: { page: number, size: number, prefix?: string, state?: number, form: 'annotator' | 'owner', sort?: string } = {
    page: 0,
    size: environment.size,
    prefix: '',
    state: null,
    form: 'annotator',
    sort: 'id,asc'
  };


  constructor(private taskService: TaskService,
              private accountService: AccountService,
              private myTaskService: MyTaskService,
              private commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
    //获取当前登录用户
    this.account = this.accountService.snapshot.currentUser;

    this.dataSource.pipe(takeUntil(this.ngOnDestroy$), filter(v => !!v))
      .subscribe(data => {
        this.pageData = data;
      });

    this.reload();
  }

  reload() {
    this.beReload.emit(this.param);
  }

  /**
   * 未完成的任务
   */
  onUndoneTask(): void {
    this.myTaskService.getUnFinishTaskCount().subscribe(
      data => {
        this.undoneTaskNumber = data;
      }
    );
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  onQuery() {
    this.param.prefix = this.formGroup.get('prefix').value;
    this.param.state = this.formGroup.get('state').value;
    this.reload();
  }

  onClaimTask(task: Task) {
    this.myTaskService.getUnFinishTaskCount()
      .subscribe(count => {
        if (count < 10) {
          this.claimOfCurrentAccount(task);
        } else {
          this.commonService.error(() => {
          }, `领取失败, 您当前有${count}个任务未完成，请先完成再领取`);
        }
      });

  }

  claimOfCurrentAccount(task: Task) {
    this.taskService.claimOfCurrentAccount(task.id).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: (state) => {
          task.state = state;
          this.reload();
          this.commonService.success(() => {
          }, '领取成功');
        },
        error: () => {
          this.commonService.error(() => {
          }, '领取失败');
        }
      });
  }

  beShowClaimTask(task: Task) {
    return ((task.publisher.id !== this.accountService.snapshot.currentUser.id) && (task.state === this.taskStates.published.value) && this.showClaimTask);
  }
}


