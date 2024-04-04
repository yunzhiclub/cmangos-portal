import {Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../service/user.service';
import { CommonService } from '../../service/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  formGroup = new FormGroup({
    name: new FormControl<string>('', Validators.required),
    username: new FormControl<string>('', [Validators.required, Validators.minLength(6), Validators.maxLength(30)]),
    email: new FormControl<string>('', [Validators.required, Validators.email]),
    password: new FormControl<string>('', [Validators.required, Validators.minLength(6), Validators.maxLength(30)]),
    repassword: new FormControl<string>('', [Validators.required, Validators.minLength(6), Validators.maxLength(30),])
  });

  constructor(private userService: UserService,
    private router: Router,
    private commonService: CommonService) {
  }

  ngOnInit(): void {
     this.checkPassword();
  }

  checkPassword() {
    this.formGroup.valueChanges.subscribe(() => {
      if (this.formGroup.get('repassword').value.length >= 6) {
        if (this.formGroup.get('password')?.value === this.formGroup.get('repassword')?.value) {
          this.formGroup.get('repassword').setErrors(null);
        } else {
          this.formGroup.get('repassword').setErrors({passwordNotMatch: '密码不相同'});
        }
      }
    });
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
