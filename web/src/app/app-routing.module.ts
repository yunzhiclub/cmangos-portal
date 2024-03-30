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
        path: 'myTask',
        loadChildren: () => import('./my-task/my-task.module').then(m => m.MyTaskModule),
      },
      {
        path: 'myTaskAdmin',
        loadChildren: () => import('./my-task/admin/admin-routing.module').then(m => m.AdminRoutingModule)
      },
      {
        path: 'task',
        loadChildren: () => import('./task/task.module').then(m => m.TaskModule)
      },
      {
        path: 'taskOwner',
        loadChildren: () => import('./task/task-owner/task-owner.module').then(m => m.TaskOwnerModule)
      },
      {
        path: 'bucket',
        loadChildren: () => import('./bucket/bucket.module').then(m => m.BucketModule),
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
        path: 'myTaskReview',
        loadChildren: () => import('./my-task-review/my-task-review.module').then(m => m.MyTaskReviewModule)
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
