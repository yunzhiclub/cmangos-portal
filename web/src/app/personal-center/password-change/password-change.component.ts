import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {CommonService} from "../../../service/common.service";
import {AccountService} from "../../../service/account.service";
import {CommonValidator} from "../../../common/validator/common-validator";

@Component({
  selector: 'app-password-change',
  templateUrl: './password-change.component.html',
  styleUrls: ['./password-change.component.css']
})
export class PasswordChangeComponent  implements OnInit {
  formGroup: FormGroup;


  constructor(private route: ActivatedRoute,
              private router: Router,
              private commonService: CommonService,
              private accountService: AccountService,
              private commonValidator: CommonValidator) {
  }

  ngOnInit(): void {
    this.formGroup = new FormGroup({
      oldPassword: new FormControl<string>('', [Validators.required], this.commonValidator.oldPasswordValidator()),
      newPassword: new FormControl<string>('', [Validators.minLength(6), Validators.maxLength(20)]),
      newPasswordAgain: new FormControl<string>('', [Validators.minLength(6), Validators.maxLength(20)])
    }, {validators: this.commonValidator.passwordMatchValidator})
  }

  onSubmit() {
    const oldPassword = this.formGroup.get('oldPassword').value;
    const newPassword = this.formGroup.get('newPassword').value;
    this.accountService.updatePassword(newPassword, oldPassword).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.onClose();
        }, '修改成功');
      },
      error: () => {
        this.commonService.error(() => {
        }, '修改失败');
      }
    });
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
