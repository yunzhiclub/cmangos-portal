import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, UntypedFormBuilder, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import { AccountService } from '../../../service/account.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  /** 登录表单对象 */
  loginForm: FormGroup;

  /** 错误信息 */
  errorInfo: string | undefined;

  constructor(
    private builder: UntypedFormBuilder,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private userService: AccountService
  ) {
    /** 创建登录表单 */
    this.loginForm = new FormGroup({
      username: new FormControl(''),
      password: new FormControl('')
    })
  }

  ngOnInit(): void {
    this.errorInfo = '';
    this.loginForm.valueChanges
      .subscribe(() => {
        this.errorInfo = '';
      });
  }

  login(): void {
    const user = {
      username: this.loginForm.get('username')?.value as string,
      password: this.loginForm.get('password')?.value as string,
    };

    this.userService.login(user)
    .subscribe({
      next: () => {
        this.router.navigateByUrl('dashboard').then();
      }, error: (err) => {
        this.errorInfo = '登录失败，请检查您填写的信息是否正确';
      }
    });
  }
}
