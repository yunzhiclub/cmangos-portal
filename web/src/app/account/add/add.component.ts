import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {Account} from 'src/entity/account';
import {AccountService} from 'src/service/account.service';
import {CommonService} from 'src/service/common.service';
import {Role} from "../../../entity/role";

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent {

  formGroup = new FormGroup({
    name: new FormControl<string>(''),
    username: new FormControl<string>(''),
    wechatNum: new FormControl<string>('')
  });

  constructor(private router: Router,
              private route: ActivatedRoute,
              private accountService: AccountService,
              private commonService: CommonService) {
  }

  onSave(): void {
    const account = this.formGroup.value as Account;

    this.accountService.addAction(account).subscribe(v => {
      this.commonService.success(() => {
        this.onClose();
      }, '添加成功');
    }, () => {
      this.commonService.error(() => {
      }, '添加失败');
    })
  }

  onClose(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
