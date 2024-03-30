import {Account} from "./account";
import {StatisticsVersion} from "./statistics-version";

/**
 * 数据统计实体
 * */
export interface Statistics {
  id: number;

  /** (数据整理人)发布已审核的任务数 */
  publishedTaskCount: number;

  /** (数据整理人)发布的已审核的图片数 */
  publishedImageCount: number;

  /** (数据整理人)发布后没尚未完成审核的任务数 */
  unDonePublishedTaskCount: number;

  /**(数据整理人)发布后没尚未完成审核的图片数*/
  unDonePublishedImageCount: number;

  /**(审核者)审核任务数*/
  auditedTaskCount: number;

  /**(审核者)正在审核中的任务数量*/
  auditingTaskCount: number;

  /**(审核者)审核图片数*/
  auditedImageCount: number;

  /**(审核者)修正的人物数*/
  fixAnnotationCount: number;

  /**(标注者)审核已完成但审核未通过人数*/
  auditedUnPassedAnnotationCount: number;

  /**(标注者)审核已完成的任务数*/
  auditedDoneTaskCount: number;

  /**(标注者)审核已完成且审核通过人数*/
  auditedPassedAnnotationCount: number;

  /**(标注者)尚未完成审核的任务数量*/
  unAuditedTaskCount: number;

  /**(标注者)尚未完成审核的人物数量*/
  unAuditedAnnotationCount: number;

  statisticsVersion: StatisticsVersion;

  createTime: number;

  updateTime: number;

}
