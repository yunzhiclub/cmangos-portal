import {OnDestroy, Pipe, PipeTransform} from '@angular/core';
import {AccountService} from '../../service/account.service';

/**
 * 单权限管道
 */
@Pipe({
  name: 'hasAuthority'
})
export class HasAuthorityPipe implements PipeTransform {

  constructor(private userService: AccountService) {
  }

  transform(value: string): boolean {
    const authorities = this.userService.snapshot.currentUser?.authorities;
    return Array.isArray(authorities) && authorities.some(authority => authority.authority === value.toUpperCase());
  }
}
