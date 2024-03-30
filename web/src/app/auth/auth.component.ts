import {Component, OnDestroy, OnInit} from '@angular/core';
import {VersionService} from '../../service/version.service';
import {Subject, takeUntil} from 'rxjs';
import {environment} from '../../environments/environment';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<null>();

  /** 当前模式 */
  mode = 'login';

  env = environment;

  showUpdateBowerTips: boolean | undefined;

  year = new Date().getFullYear();

  version: string | undefined;

  constructor(private versionService: VersionService) {
  }

  ngOnInit(): void {
    this.versionService.select(VersionService.version)
      .pipe(takeUntil(this.destroy$))
      .subscribe(version => this.version = version);
    this.checkBrowsers();
  }

  onChangeToLogin(): void {
    this.mode = 'login';
  }

  /**
   * 判断是不是需要升级的浏览器
   */
  checkBrowsers(): void {
    const ua = navigator.userAgent.toLowerCase();
    // 如果是IE或者windows版safari，跳转页面
    if (ua.match(/(trident)\/([\d.]+)/) || ua.match(/version\/([\d.]+).*safari/) || ua.match(/msie ([\d.]+)/)) {
      this.showUpdateBowerTips = true;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next(null);
    this.destroy$.complete();
  }
}
