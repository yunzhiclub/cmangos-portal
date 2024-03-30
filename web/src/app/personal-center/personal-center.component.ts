
import {Component, OnInit} from '@angular/core';
import {UserService} from '../../service/user.service';
import {User} from '../../entity/user';
import {BaseComponent} from "../../share/base-component";

@Component({
  selector: 'app-personal-center',
  templateUrl: './personal-center.component.html',
  styleUrls: ['./personal-center.component.css']
})
export class PersonalCenterComponent extends BaseComponent implements OnInit{
  account: User
  constructor(public accountService: UserService) {
    super()
  }

  ngOnInit() {
    this.accountService.select(UserService.currentUser).subscribe(account => {
      this.account = account;
    });
  }
}
