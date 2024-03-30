import {YzStatusEnum} from '../share/yz-common/yz-status-enum';
import {Role} from "./role";

/**
 * 用户实体
 */
export interface User {
  id: number;
  name: string;
  username: string;
  password: string;

  roles: Role[];
  authorities: {authority: string}[];
  state: boolean;
}


