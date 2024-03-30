import {OnDestroy, Pipe, PipeTransform} from '@angular/core';
import {AccountService} from '../../service/account.service';

/**
 * 多权限管道
 */
@Pipe({
  name: 'hasAnyRole'
})
export class HasAnyRolePipe implements PipeTransform {
  constructor(private userService: AccountService) {
  }

  transform(value: string[]): boolean {
    value = value.map(v => ("ROLE_" + v).toUpperCase());
    const authorities = this.userService.snapshot.currentUser?.authorities;
    return Array.isArray(authorities) && authorities.some(authority => value.includes(authority.authority));
  }
}
