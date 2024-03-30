import {Component, OnInit} from '@angular/core';
import {FormControl} from "@angular/forms";
import {Page} from "@yunzhi/ng-common";
import {User} from '../../../entity/user';
import {environment} from "../../../environments/environment";
import {UserService} from "../../../service/user.service";
import {CommonService} from "../../../service/common.service";

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {

  name = new FormControl<string>('');
  pageData = new Page<User>();

  constructor(private accountService: UserService,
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

    this.accountService.select(UserService.pageData).subscribe(data => {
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
