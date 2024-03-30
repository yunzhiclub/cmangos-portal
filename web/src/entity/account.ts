import {YzStatusEnum} from '../share/yz-common/yz-status-enum';
import {Role} from "./role";

/**
 * 用户实体
 */
export interface Account {
  id: number;
  name: string;
  hasContainer: boolean;
  wechatNum: string;
  username: string;
  password: string;

  roles: Role[];
  authorities: {authority: string}[];
  state: boolean;

  /**
   * 标注地址
   */
  labelAddress: string;

  /**容器名 */
  containerName: string;

  containerPort: number;

  containerUsername: string;

  containerPassword: string;

  containerState: number;
}

export const ContainerStates = {
  unborn: {value: 0, description: '未创建', clazz: ''},
  stop: {value: 1, description: '停止', clazz: 'danger'},
  running: {value: 2, description: '运行中', clazz: 'success'}
} as { [key in 'unborn' | 'stop' | 'running']: YzStatusEnum<number> }


