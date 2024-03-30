import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {environment} from 'src/environments/environment';
import {UserService} from "../../../service/user.service";
import {takeUntil} from "rxjs";
import {User} from "../../../entity/user";
import {BaseComponent} from "../../../share/base-component";

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent extends BaseComponent implements OnInit {

  environment = environment;

  currentUser: User;

  constructor(private router: Router,
              private accountService: UserService) {
    super();
  }

  ngOnInit(): void {
    this.accountService.select(UserService.currentUser).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(currentUser => {
        this.currentUser = currentUser;
      });
  }

  onLogout(): void {
    this.accountService.logout()
      .subscribe({
        next: () => {
          this.router.navigateByUrl('login').then();
        }, error: () => {
          this.router.navigateByUrl('login').then();
        }
      });
  }

}
