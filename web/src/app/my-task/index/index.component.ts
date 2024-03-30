import {Component, OnInit} from '@angular/core';
import {Page} from "@yunzhi/ng-common";
import {environment} from "../../../environments/environment";
import {take, takeUntil, timer} from 'rxjs';
import {BaseComponent} from "../../../share/base-component";
import {MyTask, MyTaskStates} from '../../../entity/my-task';
import {MyTaskService} from "../../../service/my-task.service";
import {FormControl, FormGroup} from "@angular/forms";
import {CommonService} from 'src/service/common.service';
import {ActivatedRoute, Router} from '@angular/router';
import {AccountService} from 'src/service/account.service';
import {Account, ContainerStates} from 'src/entity/account';

@Component({
  selector: 'app-index', templateUrl: './index.component.html', styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit {
  currentUser: Account;
  isCountingDown: boolean = false;
  countdown: number = 120;

  pageData = new Page<MyTask>();

  myTaskStates = MyTaskStates;
  containerStates = ContainerStates;
  param = {
    page: 0, size: environment.size, name: '' , state: null
  } as {page: number, size: number, name: string, state: number}

  formGroup = new FormGroup({
    name: new FormControl<string>(''),
    state: new FormControl<number>(null)
  })

  constructor(private myTaskService: MyTaskService,
              private commonService: CommonService,
              private route: ActivatedRoute,
              private router: Router,
              private accountService: AccountService) {
    super();
  }

  ngOnInit(): void {
    this.accountService.select(AccountService.currentUser).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(currentUser => {
        this.currentUser = currentUser;
      });

    this.myTaskService.select(MyTaskService.pageData)
      .pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });

    const params = this.myTaskService.snapshot.httpParams;
    if(params) {
      this.param = {...this.param, ...params}
    }
    this.formGroup.get('state').setValue(this.param.state)
    this.reload();
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  reload(): void {
    this.myTaskService.pageAction(this.param);
  }

  onQuery() {
    this.param.name = this.formGroup.get('name').value;
    this.param.state = this.formGroup.get('state').value;
    this.reload();
  }

  onPush(id: number): void {
    this.myTaskService.pushTask(id).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: () => {
          this.commonService.success(() => {
            this.onClose();
          }, '推送成功');
        }, error: () => {
          this.commonService.error(() => {
            this.onClose();
          }, '推送失败');
        }
      });
  }

  onClose() {
    this.router.navigate(['./'], {relativeTo: this.route});
  }

  onStartAnnotate(myTask: MyTask) {
    if (this.currentUser.containerState === 2) {
      this.onPushMyTask(myTask);
    } else if (this.currentUser.containerState === 1) {
      this.startCountdown();
      this.onStartContainer(myTask);
    } else {
      this.startCountdown();
      this.onCreateContainer(myTask);
    }
  }

  /**
   * 启动容器，延迟60秒再进行推送，确保容器启动成功
   */
  onStartContainer(myTask: MyTask) {
    this.accountService.startContainer(this.currentUser.id).subscribe(value => {
      const state = this.accountService.getState();
      state.currentUser.containerState = value;
      this.accountService.next(state);
      setTimeout(() => {
        this.onPushMyTask(myTask);
      }, 60000)
    });
  }

  /**
   * 创建容器，延迟30秒再进行启动容器，确保容器创建成功
   */
  onCreateContainer(myTask: MyTask) {
    this.accountService.createContainer(this.currentUser).subscribe((value => {
      setTimeout(() => {
        this.onStartContainer(myTask);
      }, 30000)
    }))
  }

  onPushMyTask(myTask: MyTask) {
    this.myTaskService.pushMyTaskToLabelStudio(myTask.id).subscribe(() => {
      this.commonService.success(() => {
        this.isCountingDown = false
      }, '推送成功');
    }, error => {
      this.commonService.error(() => {
        this.isCountingDown = false;
      }, '推送失败');
    });
  }


  /*
 * 实现倒计时效果
 * */
  startCountdown() {
    this.isCountingDown = true;
    const source = timer(0, 1000);

    const subscription = source.pipe(
      take(this.countdown)).subscribe({
      next: () => {
        this.countdown--;
        if (this.countdown === 0) {
          this.isCountingDown = false;
          this.countdown = 120
        }
      }
    });
  }

  onAnnotate(myTask: MyTask) {
    const url = this.accountService.getAccountLabelStudioUrl(this.accountService.snapshot.currentUser, myTask.labelProjectId);
    window.open(url, "_blank");
  }

  onRePushToLabelStudio(myTask: MyTask) {
    this.commonService.confirm(() => {
      this.myTaskService.rePushToLabelStudio(myTask).subscribe(() => this.commonService.success());
    }, "重新推送将删除已标注信息，该功能仅可在无法查看图片时使用，系统将记录您使用该功能的频次，请确认")
  }
}
