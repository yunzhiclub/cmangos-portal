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
      BaseMenuRoles.annotator.value,
      BaseMenuRoles.customer.value,
      BaseMenuRoles.auditor.value,
      BaseMenuRoles.dataClear.value
    ]
  },
  {
    name: '我的任务',
    url: 'myTask',
    icon: 'bi bi-person-lines-fill',
    roles: [BaseMenuRoles.annotator.value]
  },
  {
    name: '任务管理',
    url: 'myTaskAdmin',
    icon: 'bi bi-person-lines-fill',
    roles: [BaseMenuRoles.admin.value]
  },
  {
    name: '任务中心',
    url: 'task',
    icon: 'bi bi-list-task',
    roles: [BaseMenuRoles.annotator.value]
  },
  {
    name: '任务中心',
    url: 'taskOwner',
    icon: 'bi bi-database-fill-down',
    roles: [BaseMenuRoles.customer.value]
  },
  {
    name: '桶管理',
    url: 'bucket',
    icon: 'bi bi-bucket-fill',
    roles: [BaseMenuRoles.dataClear.value]
  },
  {
    name: '审核管理',
    url: 'myTaskReview',
    icon: 'bi bi-file-earmark-medical',
    roles: [BaseMenuRoles.auditor.value]
  },
  {
    name: '用户管理',
    url: 'account',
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
      BaseMenuRoles.annotator.value,
      BaseMenuRoles.customer.value,
      BaseMenuRoles.auditor.value,
      BaseMenuRoles.dataClear.value]
  }
];
