import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { UserService } from '../../service/user.service';
import { CommonService } from '../../service/common.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  formGroup = new FormGroup({
    name: new FormControl('', Validators.required),
    username: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(30)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(30)]),
    repassword: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(30)])
  }, [this.checkPassword]);

  constructor(private userService: UserService,
    private router: Router,
    private commonService: CommonService) {
  }

  checkPassword(control: AbstractControl): ValidationErrors | null {
    if (control.get('password').value === control.get('repassword').value) {
      return null;
    }
    return {passwordNotMatch: '密码不匹配'}
  }


  onSubmit() {
    const formValue = this.formGroup.value;
    this.userService.register({name: formValue.name, email: formValue.email, username: formValue.username, password: formValue.password})
    .subscribe(() => {
      this.commonService.success(() => {
        this.router.navigateByUrl('login');
      });
    })
  }
}
