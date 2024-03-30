
export const BaseMenuRoles = {
  admin: {
    value: 'role_admin',
    description: '管理员'
  },
  annotator: {
    value: 'role_annotator',
    description: '标注员'
  },
  customer: {
    value: 'role_customer',
    description: '客户(甲方)'
  },
  auditor: {
    value: 'role_auditor',
    description: '审核员'
  },
  dataClear: {
    value: 'role_dataClear',
    description: '数据整理员'
  }
}

/**
 * 前台菜单实体
 */
export class BaseMenu {
  /** 名称 */
  name: string | undefined;

  /** 路由 */
  url: string | undefined;

  /** 图标 */
  icon: string | undefined;

  /** 默认显示: 可选 无论是否有权限都显示 */
  roles: string[];
}
