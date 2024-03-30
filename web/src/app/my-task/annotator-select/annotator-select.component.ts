import { Component } from '@angular/core';
import {FormControl} from "@angular/forms";
import {Account} from "../../../entity/account";
import {AccountService} from "../../../service/account.service";

@Component({
  selector: 'app-annotator-select',
  templateUrl: './annotator-select.component.html',
  styleUrls: ['./annotator-select.component.css']
})
export class AnnotatorSelectComponent {

  annotatorAccount = new FormControl<Account>(null);
  annotatorAccounts: Account[]

  registerOnChange(fn: (auditor: Account) => void): void {
    this.annotatorAccount.valueChanges.subscribe((value) => {
      fn(value);
    })
  }

  constructor(private accountService: AccountService) {
  }

  ngOnInit(): void {
    this.accountService.getAllAnnotator().subscribe((value => {
      this.annotatorAccounts = value as Account[]
    }));
  }

  registerOnTouched(fn: any): void {
  }

  writeValue(auditor: Account): void {
    if (auditor === null) {
      return;
    }
    this.annotatorAccount.setValue(auditor);
  }

  compareFn(t1: { id: number }, t2: { id: number }): boolean {
    return t1 && t2 ? t1.id === t2.id : t1 === t2;
  }
}
