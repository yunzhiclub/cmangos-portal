import {Component, forwardRef, OnInit} from '@angular/core';
import {Account} from "../../../entity/account";
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";
import {AccountService} from "../../../service/account.service";

@Component({
  selector: 'app-review-account-select',
  templateUrl: './review-account-select.component.html',
  styleUrls: ['./review-account-select.component.css'],
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => ReviewAccountSelectComponent)}
  ]
})
export class ReviewAccountSelectComponent implements ControlValueAccessor, OnInit {

  auditorAccount = new FormControl<Account>(null);
  auditorAccounts: Account[]

  registerOnChange(fn: (auditor: Account) => void): void {
    this.auditorAccount.valueChanges.subscribe((value) => {
      fn(value);
    })
  }

  constructor(private accountService: AccountService) {
  }

  ngOnInit(): void {
    this.accountService.getAllAuditor().subscribe((value => {
      this.auditorAccounts = value as Account[]
    }))
  }

  registerOnTouched(fn: any): void {
  }

  writeValue(auditor: Account): void {
    if (auditor === null) {
      return;
    }
    this.auditorAccount.setValue(auditor);
  }

  compareFn(t1: { id: number }, t2: { id: number }): boolean {
    return t1 && t2 ? t1.id === t2.id : t1 === t2;
  }
}

