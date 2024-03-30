import {MyTask} from "./my-task";
import {Annotation} from "./Annotation";

export interface MyTaskItem {
  id: number;
  bucket: string;
  myTask: MyTask;
  beAnnotated: boolean;
  annotatedCount: number;
  prefix: string;
  annotations: Annotation[];
}
