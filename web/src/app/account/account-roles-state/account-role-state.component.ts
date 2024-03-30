import {Component, forwardRef, Input, OnDestroy, OnInit} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from '@angular/forms';
import {RoleService} from '../../../service/role.service';
import {Subject, takeUntil} from 'rxjs';
import {Role} from '../../../entity/role';

@Component({
  selector: 'app-account-role-state',
  templateUrl: './account-role-state.component.html',
  styleUrls: ['./account-role-state.component.css'],
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => AccountRoleStateComponent)}
  ]
})
export class AccountRoleStateComponent implements OnInit, OnDestroy, ControlValueAccessor {
  private onDestroy$ = new Subject<null>();

  accountRoles = [] as Role[];

  selectRoles = new FormControl<string[]>([]);


  constructor(private roleService: RoleService) {
  }

  ngOnInit(): void {
    this.roleService.select(RoleService.getAll)
      .pipe(takeUntil(this.onDestroy$))
      .subscribe(roles => {
        this.accountRoles = roles;
      });
    this.roleService.getAll();
  }

  registerOnChange(fn: (role: string[]) => void) {
    this.selectRoles.valueChanges.subscribe((value) => {
      fn(value);
    })
  }

  writeValue(role: string[]) {
    this.selectRoles.setValue(role);
  }

  registerOnTouched(fn: any): void {

  }

  setDisabledState?(isDisabled: boolean): void {
  }

  compareWith(a: Role, b: Role) {
    return a === b || a?.id === b?.id;
  };

  ngOnDestroy(): void {
    this.onDestroy$.next(null);
    this.onDestroy$.complete();
  }
}
