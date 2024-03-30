import {BaseMenu, BaseMenuRoles} from '../entity/base-menu';

/**
 * 菜单配置
 */
export const menus: Array<BaseMenu> = [
  {
    name: '首页',
    url: 'dashboard',
    icon: 'bi bi-speedometer2',
    roles: [BaseMenuRoles.admin.value,
      BaseMenuRoles.annotator.value
    ]
  },
  {
    name: '用户管理',
    url: 'user',
    icon: 'bi bi-person',
    roles: [BaseMenuRoles.admin.value]
  },
  {
    name: '系统配置',
    url: 'settings',
    icon: 'bi bi-gear-fill',
    roles: [BaseMenuRoles.admin.value]
  },
  {
    name: '个人中心',
    url: 'personalCenter',
    icon: 'bi bi-person-circle',
    roles: [BaseMenuRoles.admin.value,
      BaseMenuRoles.annotator.value]
  }
];
