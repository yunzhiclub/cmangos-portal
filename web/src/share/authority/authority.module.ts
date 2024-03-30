import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HasAnyAuthorityPipe} from './has-any-authority.pipe';
import {HasAuthorityPipe} from './has-authority.pipe';
import {HasRolePipe} from './has-role.pipe';
import {HasAnyRolePipe} from './has-any-role.pipe';


@NgModule({
  declarations: [HasAnyAuthorityPipe, HasAuthorityPipe, HasRolePipe, HasAnyRolePipe],
  imports: [
    CommonModule
  ],
  exports: [
    HasAnyAuthorityPipe, HasAuthorityPipe, HasRolePipe, HasAnyRolePipe
  ],
  providers: [
    HasAnyAuthorityPipe, HasAuthorityPipe, HasRolePipe, HasAnyRolePipe
  ]
})
export class AuthorityModule {
}
