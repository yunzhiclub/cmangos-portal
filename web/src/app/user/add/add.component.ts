import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {User} from 'src/entity/user';
import {UserService} from 'src/service/user.service';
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
              private accountService: UserService,
              private commonService: CommonService) {
  }

  onSave(): void {
    const account = this.formGroup.value as User;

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
