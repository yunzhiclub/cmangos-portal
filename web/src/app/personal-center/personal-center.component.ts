
import {Component, OnInit} from '@angular/core';
import {AccountService} from '../../service/account.service';
import {Account, ContainerStates} from '../../entity/account';
import {BaseComponent} from "../../share/base-component";

@Component({
  selector: 'app-personal-center',
  templateUrl: './personal-center.component.html',
  styleUrls: ['./personal-center.component.css']
})
export class PersonalCenterComponent extends BaseComponent implements OnInit{
  containerState = ContainerStates;

  account: Account
  constructor(public accountService: AccountService) {
    super()
  }

  ngOnInit() {
    this.accountService.select(AccountService.currentUser).subscribe(account => {
      this.account = account;
    });
  }

  onStartContainer() {
    this.accountService.startContainerOfCurrentAccount().subscribe();
  }
}
