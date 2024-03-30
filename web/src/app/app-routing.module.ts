import {inject, NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {LayoutComponent} from "./part/layout/layout.component";
import {filter, map, of} from "rxjs";
import {AccountService} from "../service/account.service";

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    component: LayoutComponent,
    canActivateChild: [() => {
      // 保证在子路由生效时，当前登录用户存在，避免一些因刷新带来的在过滤器生效时当前登录用户为null的问题
      return inject(AccountService).select(AccountService.currentUser).pipe(map(v => !!v));
    }],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
      },
      {
        path: 'personalCenter',
        loadChildren: () => import('./personal-center/personal-center.module').then(m => m.PersonalCenterModule),
      },
      {
        path: 'account',
        loadChildren: () => import('./account/account-routing.module').then(m => m.AccountRoutingModule)
      },
      {
        path: 'settings',
        loadChildren: () => import('./settings/settings.module').then(m => m.SettingsModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
