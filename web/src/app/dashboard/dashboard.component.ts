import {Component, OnInit} from '@angular/core';
import {takeUntil} from 'rxjs';
import {Account} from 'src/entity/account';
import {AccountService} from 'src/service/account.service';
import {BaseComponent} from 'src/share/base-component';
import {BaseMenuRoles} from '../../entity/base-menu';
import {Role} from '../../entity/role';
import {environment} from '../../environments/environment';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent extends BaseComponent implements OnInit {
  currentUser: Account;


  protected accountRoles = new Array<Role>();


  param = {
    page: 0,
    size: environment.size,
  };

  constructor(private accountService: AccountService
  ) {
    super()
  }

  ngOnInit(): void {
    // 获取当前登录用户
    this.accountService.select(AccountService.currentUser).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(currentUser => {
        this.currentUser = currentUser;
      });
  }

  gridStyle = {
    width: '33%',
    textAlign: 'center',
    border: '1px solid black'
  };

  protected readonly BaseMenuRoles = BaseMenuRoles;
}
