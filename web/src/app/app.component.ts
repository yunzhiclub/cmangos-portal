import {Component, Inject, OnInit, Optional} from '@angular/core';
import {AccountService} from '../service/account.service';
import {HTTP_INTERCEPTORS, HttpInterceptor} from '@angular/common/http';
import {NgxSpinnerService} from 'ngx-spinner';
import {Assert, randomNumber} from '@yunzhi/utils';
import {HttpErrorInterceptor, HttpErrorResponse, LoadingInterceptor} from '@yunzhi/ng-common';
import {CommonService} from '../service/common.service';
import {VersionService} from "../service/version.service";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  spinnerType: string;
  spinnerTypes = ['ball-fussion', 'ball-clip-rotate-multiple',
    'ball-spin-clockwise', 'cog', 'square-jelly-box', 'timer', 'ball-atom'];

  constructor(public accountService: AccountService,
              @Optional() @Inject(HTTP_INTERCEPTORS) private httpInterceptors: HttpInterceptor[],
              private commonService: CommonService,
              private spinner: NgxSpinnerService,
              private route: ActivatedRoute,
              private router: Router,
              private versionService: VersionService) {
  }

  ngOnInit(): void {
    this.versionService.checkoutVersion();
    this.accountService.initCurrentLoginUser().subscribe();
    this.generateSpinnerType();
    if (Array.isArray(this.httpInterceptors)) {
      const httpInterceptor = this.httpInterceptors.find(v => v instanceof HttpErrorInterceptor) as HttpErrorInterceptor;
      if (httpInterceptor) {
        httpInterceptor.error = (errorResponse: HttpErrorResponse, message: string) => {
          this.commonService.error(() => {
          }, errorResponse.message, message);
        };

        // 发生401错误时，回跳转至登录界面
        httpInterceptor.goToLoginPath = () => {
          if (!this.router.url.startsWith(`/login`)) {
            this.router.navigateByUrl("login").then();
          }
        }
      }

      const loadingInterceptor = this.httpInterceptors.find(v => v instanceof LoadingInterceptor) as LoadingInterceptor;
      if (loadingInterceptor) {
        loadingInterceptor.showLoading = () => {
          this.spinner.show().then();
        }
        loadingInterceptor.hideLoading = () => {
          this.spinner.hide().then();
        }
      }
    }

    Assert.showError = (message) => {
      this.commonService.error(() => {
      }, message);
      throw Error(message);
    };
  }

  generateSpinnerType() {
    this.spinnerType = this.spinnerTypes[randomNumber() % this.spinnerTypes.length];
  }
}
