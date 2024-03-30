import { Account } from './account';
import { MyTask } from './my-task';
import {YzStatusEnum} from '../share/yz-common/yz-status-enum';
/**
 * 任务审核 实体
 */
export interface MyTaskReview {
	id: number;
	name: string;
	//审核用户
	account: Account;
	//状态
	state: number;
	//我的任务
	myTask: MyTask;
	//修正数量
  correctCount: number;

  labelStudioProjectId: number;
  //提交用户
  submitUser: Account;
}

export const MyTaskReviewStates = {
  init: {value: 0, description: '待领取', clazz: 'secondary'},
  claimed: {value: 1, description: '已领取', clazz: 'dark'},
  approving: {value: 2, description: '审核中', clazz: 'primary'},
  done: {value: 3, description: '审核完成', clazz: 'success'},
} as { [key in 'init' | 'claimed' | 'approving' | 'done']: YzStatusEnum<number>}
