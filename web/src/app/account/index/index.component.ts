import {Component, OnInit} from '@angular/core';
import {FormControl} from "@angular/forms";
import {Page} from "@yunzhi/ng-common";
import {Account, ContainerStates} from '../../../entity/account';
import {environment} from "../../../environments/environment";
import {AccountService} from "../../../service/account.service";
import {CommonService} from "../../../service/common.service";

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {

  name = new FormControl<string>('');
  pageData = new Page<Account>();

  containerStates = ContainerStates;

  constructor(private accountService: AccountService,
              private commonService: CommonService) {
  }

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  onQuery(): void {
    this.param.name = this.name.value;
    this.reload();
  }

  ngOnInit(): void {
    this.reload();

    this.accountService.select(AccountService.pageData).subscribe(data => {
        this.pageData = data;
      });
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  onChangeState(id: number, state: boolean) {
    const description = state ? '冻结' : '解冻';

    this.accountService.changeState(id).subscribe((value) => {
      this.commonService.success(() => {
      }, description + '成功');
    }, error => {
      this.commonService.error(() => {
      }, description + '失败');
    });
  }

  reload(): void {
    this.accountService.pageAction(this.param);
  }

  /**同步容器状态 */
  syncContainerState(account: Account): void {
    this.commonService.confirm(() => {
      this.accountService.syncContainerState(account.id).subscribe({
          next: (state) => {
            account.containerState = state;
            this.commonService.success(() => {
            }, '同步成功');
          },
          error: () => {
            this.commonService.error(() => {
            }, '同步失败');
          },
        }
      );
      this.commonService.loadingToast(() => {
      }, "请等待", "同步中");
    }, "是否确认同步");
  }

  onCreateContainer(account: Account) {
    this.accountService.createContainer(account).subscribe();
  }

  onStartContainer(account: Account) {
    this.accountService.startContainer(account.id).subscribe(state => {
      account.containerState = state;
      this.commonService.success(() => {}, "首次启动需要约1分钟时间，请1分钟后访问");
    });
  }

  onStopContainer(account: Account) {
    this.accountService.stopContainer(account.id).subscribe(state => {
      account.containerState = state;
    });
  }

  resetPassword(id: number):void {
    this.commonService.confirm(() => {
      this.accountService.resetPassword(id).subscribe(data => {
        this.commonService.success(() => {
        }, '新密码:' + data);
      }, error => {
        this.commonService.error(() => {
        }, '重置密码失败' + error.message)
      });
    }, '是否重置密码');
  }
}
