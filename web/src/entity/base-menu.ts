
export const BaseMenuRoles = {
  admin: {
    value: 'role_admin',
    description: '管理员'
  },
  annotator: {
    value: 'role_user',
    description: '用户'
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
