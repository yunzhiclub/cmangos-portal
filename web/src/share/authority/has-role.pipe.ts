import {OnDestroy, Pipe, PipeTransform} from '@angular/core';
import {AccountService} from '../../service/account.service';

/**
 * 单权限管道
 */
@Pipe({
  name: 'hasRole'
})
export class HasRolePipe implements PipeTransform {

  constructor(private userService: AccountService) {
  }

  transform(value: string): boolean {
    value = "ROLE_" + value;
    const authorities = this.userService.snapshot.currentUser?.authorities;
    return Array.isArray(authorities) && authorities.some(authority => authority.authority === value.toUpperCase());
  }
}
