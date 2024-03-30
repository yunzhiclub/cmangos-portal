import { Component, OnInit } from '@angular/core';
import {filter, map, takeUntil} from 'rxjs';
import {Account, ContainerStates} from 'src/entity/account';
import { MyTask } from 'src/entity/my-task';
import { AccountService } from 'src/service/account.service';
import { MyTaskService } from 'src/service/my-task.service';
import { BaseComponent } from 'src/share/base-component';
import {BaseMenuRoles} from '../../entity/base-menu';
import {Assert} from "@yunzhi/utils";
import {Role} from "../../entity/role";
import {Page} from "@yunzhi/ng-common";
import {Statistics} from "../../entity/statistics";
import {StatisticService} from "../../service/statistic.service";
import {environment} from "../../environments/environment";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent extends BaseComponent implements OnInit {
  currentUser: Account;
  containerStates = ContainerStates;
  doingTaskCount: number;
  doneTaskCount: number;
  annotatedTaskCount: number;
  annotateAccountCount: number;
  annotateSuccessAccountCount: number;
  isCustomer = false;
  annotator = false;

  protected  accountRoles = new Array<Role>();

  pageData = new Page<Statistics>({content: []});

  param = {
    page: 0,
    size: environment.size,
  };

  constructor(private accountService: AccountService,
              private myTaskService: MyTaskService,
              private statisticsService: StatisticService) {
    super()
  }

  ngOnInit(): void {
    this.statisticsService.select(StatisticService.pageData)
      .pipe(takeUntil(this.ngOnDestroy$), filter(v => !!v))
      .subscribe(data => {
        this.pageData = data;
      })

    const params = this.statisticsService.snapshot.httpParams;
    if(params) {
      this.param = {...this.param, ...params}
    }
    this.reload();

    this.accountService.getAllRoles().pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(roles => this.accountRoles = roles)

    // 获取当前登录用户
    this.accountService.select(AccountService.currentUser).pipe(takeUntil(this.ngOnDestroy$))
    .subscribe(currentUser => {
      this.currentUser = currentUser;

      /**角色是否为客户*/
      if(this.currentUser.roles) {
        this.isCustomer = this.currentUser.roles.map(v => v.key)
          .toLocaleString().includes(BaseMenuRoles.customer.value)
        this.annotator = this.currentUser.roles.map(v => v.key)
          .toLocaleString().includes(BaseMenuRoles.annotator.value)
      }
    });

    // 判断当前登录用户未完成的任务数量
    this.myTaskService.getUnFinishTaskCount().pipe(takeUntil(this.ngOnDestroy$))
    .subscribe(count => this.doingTaskCount = count);

    this.getDoneTaskCount();
    this.getAnnotatedTaskCount();
    this.getAnnotateAccountCount();
    this.getAnnotateSuccessAccountCount();
  }

  /**
   * 启动容器
   */
  onStartContainer() {
    this.accountService.startContainerOfCurrentAccount().subscribe();
  }

  /**
   * 创建容器
   */
  onCreateContainer() {
    this.accountService.createContainerOfCurrentAccount().subscribe();
  }

  reload(): void {
    this.statisticsService.pageAction(this.param)
  }

  /**
   * 新任务推送
   */
  onTaskPush() {
    // this.accountService.
  }

  /**
   * 开始标注
   */
  onStartAnnotate() {
    const myTask =  {} as MyTask;
    myTask.id = 1;
    this.myTaskService.pushMyTaskToLabelStudio(myTask.id).subscribe();
  }


  getLabelStudioUrl() {
    return this.accountService.getCurrentAccountLabelStudioUrl();
  }

  /**
  *  审核通过的任务数量（对应已审核状态）
  * */
  getDoneTaskCount() {
    this.myTaskService.getDoneTaskCount().subscribe(count => {
      Assert.isNumber(count, '返回的数量必须是number类型');
      this.doneTaskCount = count;
    });
  }

  /**
   * 已完成的任务数量（状态：待审核）
   * */
  getAnnotatedTaskCount() {
    this.myTaskService.getAnnotatedTaskCount().subscribe(count => {
      Assert.isNumber(count, '返回的数量必须是number类型');
      this.annotatedTaskCount = count;
    })
  }

  /**
   * 标注的人物数量
   * */
  getAnnotateAccountCount() {
    this.myTaskService.getAnnotateAccountCount().subscribe(count => {
      Assert.isNumber(count, '返回的数量必须是number类型');
      this.annotateAccountCount = count;
    })
  }

  /**
   * 审核通过的人物数量
   */
  getAnnotateSuccessAccountCount() {
    this.myTaskService.getAnnotateSuccessAccountCount().subscribe(count => {
      Assert.isNumber(count, '返回的数量必须是number类型');
      this.annotateSuccessAccountCount = count;
    })
  }

  gridStyle = {
    width: '33%',
    textAlign: 'center',
    border: '1px solid black'
  };

  onChangeSize(size: number) {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number) {
    this.param.page = page;
    this.reload();
  }

  protected readonly BaseMenuRoles = BaseMenuRoles;
}
