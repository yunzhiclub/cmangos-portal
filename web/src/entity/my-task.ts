import { Task } from "./task";
import {MyTaskItem} from "./my-task-item";
import {Account} from './account';
import {YzStatusEnum} from '../share/yz-common/yz-status-enum';
import {MyTaskReview} from './my-task-review';

export const MyTaskStates = {
  init: {value: 0, description: '未开始', clazz: 'primary'},
  imported: {value: 1, description: '待标注', clazz: 'info'},
  annotating: {value: 2, description: '标注中', clazz: 'secondary'},
  annotated: {value: 3, description: '待审核', clazz: 'success'},
  approving: {value: 4, description: '审核中', clazz: 'secondary'},
  done: {value: 5, description: '已审核', clazz: 'secondary'}
} as { [key in 'init' | 'imported' | 'annotating' | 'annotated' | 'approving' | 'done']: YzStatusEnum<number>};

export interface MyTask {
  id: number
  name: string;
  /**
   * 状态
   */
  state: number;
  /**
   * 領取時間 = 创建时间
   */
  createTime: number;

  account: Account;

  /**图片已标注数量 */
  labeledImgNum: number;

  /** 已审核数*/
  checkedImgNum: number;

  /** 当前任务的图片总数*/
  totalImgNum: number;

  /**已标注数人物主体数 */
  labeledPerNum: number;

  /**已审核人物主体数 */
  checkedPerNum : number;

  /**该任务集图片中总共出现的人物主体数 */
  totalPerNum: number;

  /**是否已推送*/
  bePushed: Boolean

  /**
   * 标注人员起始 ID
   */
  labelBeginId: number;

  /**
   * 任务审核
   */
  myTaskReview: MyTaskReview;

  /**
   * 标注系统对应的工程 ID
   */
  labelProjectId: number | null;

  /**任务 */
  task: Task;
  items: MyTaskItem[]
}
