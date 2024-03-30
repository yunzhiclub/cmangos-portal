import {OnDestroy, Pipe, PipeTransform} from '@angular/core';
import {UserService} from '../../service/user.service';

/**
 * 多权限管道
 */
@Pipe({
  name: 'hasAnyAuthority'
})
export class HasAnyAuthorityPipe implements PipeTransform {
  constructor(private userService: UserService) {
  }

  transform(value: string[]): boolean {
    value = value.map(v => v.toUpperCase());
    const authorities = this.userService.snapshot.currentUser?.authorities;
    return Array.isArray(authorities) && authorities.some(authority => value.includes(authority.authority));
  }
}
