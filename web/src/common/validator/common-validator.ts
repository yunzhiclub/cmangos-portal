import {Injectable} from "@angular/core";
import {AccountService} from "../../service/account.service";
import {AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn} from "@angular/forms";
import {map, Observable} from "rxjs";

@Injectable({
  providedIn: "root"
})
export class CommonValidator {
  static accountService: AccountService;

  constructor(accountService: AccountService,){
    CommonValidator.accountService = accountService;
  }

  /**
   * 验证原密码是否正确
   */
  oldPasswordValidator(): AsyncValidatorFn {
    return (ctrl: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
      return CommonValidator.accountService.checkPasswordIsRight(ctrl.value)
        .pipe(map(data => {
          return data ? {passwordError: true} : null;
        }));
    };
  }

  /**
   * 验证2次密码是否相等
   */
  passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const newPassword = control.get('newPassword');
    const newPasswordAgain = control.get('newPasswordAgain');
    return newPassword && newPasswordAgain && newPassword.value === newPasswordAgain.value ? null : {
      passwordMismatch: true
    };
  };


}
