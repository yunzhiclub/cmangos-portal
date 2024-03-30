import {Account} from "./account";

/**
 * 任务 实体
 */
export interface Task {
  id: number;

  // 序号(人物起始编号）
  serialNumber: number;

  // 名称
  prefix: string;

  // 发布时间
  createTime: number

  // STATE_INIT = 0;         // 整理中
  // STATE_TO_PUBLISH = 1;   // 待发布
  // STATE_PUBLISHED = 2;    // 已发布
  // STATE_ASSIGNED = 3;     // 已领取
  // STATE_ANNOTATING = 4;   // 标注中
  // STATE_ANNOTATED = 5;    // 待审核
  // STATE_APPROVING = 6;    // 审核中
  // STATE_DONE = 7;         // 已完成
  // STATE_PUSHED = 8;       // 已推送
  // STATE_ARCHIVED= 9;      // 已归档
  state: number;

  /**
   * 需要标注的对象数
   */
  objectCount: number;

  imageCount: number;

  // 领取时间
  collectionTime: number;

  // 过期时间
  expirationTime: number;

  // 领取人
  receiver: Account | null;

  // 发布人
  publisher: Account | null;

  // 发布时间
  publishTime: number | null;

  // 操作
  controls: number;

  //桶
  bucket: string
}
