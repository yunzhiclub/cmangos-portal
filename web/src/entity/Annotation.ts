import {MyTaskItem} from "./my-task-item";
import {YzStatusEnum} from '../share/yz-common/yz-status-enum';

export const AnnotationStates = {
  init: {value: 0, description: '待审核', clazz: 'secondary'},
  pass: {value: 1, description: '审核通过', clazz: 'success'},
  reject: {value: 2, description: '审核未通过', clazz: 'danger'},
} as { [key in 'init' | 'pass' | 'reject']: YzStatusEnum<number>}

/**
 * 标注数据
 */
export class Annotation {
  id: number;
  beSuccess: boolean;

  myTaskItem: MyTaskItem;

  /**
   * 每个标注都应该有唯一的人员ID
   */
  personalId: number;

  auditSuggest: string;

  updateTime: number;

  createTime: number;

  state: number;

  /**
   * 存储最终文件对应的json标注数据
   */
  jsonFilename: string;

  errorMessage: string;

  /**
   * 交付给甲方的xml数据
   */
  xmlFilename: string;

  labelXml: string;
}
