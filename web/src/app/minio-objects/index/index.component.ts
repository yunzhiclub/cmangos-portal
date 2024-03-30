import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {MinioObject} from 'src/entity/minio-object';
import {MinioService} from 'src/service/minio.service';
import {filter, map, Subject, takeUntil} from 'rxjs';
import {BucketService} from '../../../service/bucket.service';
import {PrefixService} from '../../../service/prefix.service';
import {TaskService} from '../../../service/task.service';
import {Task} from 'src/entity/task';
import { TaskStates } from 'src/share/task-state-pipe/task-status.pipe';
import {FormControl} from "@angular/forms";
import {Page} from "@yunzhi/ng-common";
import {environment} from "../../../environments/environment";
import {CommonService} from "../../../service/common.service";

@Component({
  selector: 'app-minio-objects-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit, OnDestroy {
  private destroySubject$ = new Subject<null>();

  state = {prefix: ""} as {prefix: string, bucketName: string};

  numSelect = new FormControl<string>('4');

  params = {
    page: 0,
    size: environment.size
  }

  @Output() callBackMethod: EventEmitter<void> = new EventEmitter<void>;

  @Input()
  set bucketName(value: string) {
    this.state.bucketName = value;
    this.bucketService.setCurrentBucketName(value);
  }

  get bucketName(): string {
    return this.state.bucketName;
  }

  isRoot = true;

  minioObjects = [] as MinioObjectWrapper[];

  @Input()
  set prefix(data: string) {
    this.state.prefix = data;
    this.isRoot = !!data;
    this.prefixService.setCurrentPrefix(data);
    if (this.init) {
      this.fetchData();
    }
  }

  private init = false;

  get prefix(): string {
    return this.state.prefix;
  }

  dirs = new Page({content: []}) as Page<MinioObjectWrapper>;

  images = [] as MinioObjectWrapper[];

  constructor(public minioService: MinioService,
              public prefixService: PrefixService,
              public taskService: TaskService,
              public commonService: CommonService,
              public bucketService: BucketService) {
  }

  ngOnInit(): void {
    this.init = true;

    this.minioService.select(MinioService.getImages)
      .pipe(takeUntil(this.destroySubject$))
      .subscribe(data => {
        this.images = data.map(v => {
          return {...v, ...{beChoose: false, task: null}}
        });
        this.mergeObjects();
      });

    this.taskService.select(TaskService.pageUnpublishedTasks)
      .pipe(takeUntil(this.destroySubject$), filter(v => !!v))
      .pipe(map(page => {
        const dirs = page.content.map(task => {
          return {
            name: task.prefix,
            beDir: true,
            beJson: false,
            beXml: false,
            beDeleteMarker: false,
            beImage: false,
            url: null,
            beChoose: false,
            task: task
          } as MinioObjectWrapper
        });
        return new Page<MinioObjectWrapper>({
          number: page.number,
          size: page.size,
          numberOfElements: page.numberOfElements,
          totalElements: page.totalElements,
          content: dirs,
          first: page.first,
          last: page.last
        });
      }))
        .subscribe(data => {
          this.dirs = data;
          this.mergeObjects();
        });

    this.fetchData();
  }

  changeRowImageNum(num: string): void {
    this.numSelect.setValue(num);
  }

  fetchData() {
    if (this.bucketName) {
      this.taskService.getCurrentTask(this.bucketName, this.prefix).subscribe();
      this.taskService.pageUnpublishedTasks(this.bucketName, this.prefix, this.params);
      this.minioService.getImages(this.bucketName, this.prefix);
    }
  }

  getParentPath(path: string) {
    // 移除尾部的斜杠（如果存在）
    const trimmedPath = path.endsWith('/') ? path.slice(0, -1) : path;
    // 找到倒数第一个斜杠的位置
    const lastSlashIndex = trimmedPath.lastIndexOf('/');
    // 如果没有找到斜杠（即，没有父路径），返回空字符串
    if (lastSlashIndex === -1) return '';
    // 否则，返回从开头到倒数第一个斜杠的部分（即父路径），并确保尾部有斜杠（如果原始输入就是有斜杠的形式）
    return trimmedPath.slice(0, lastSlashIndex) + (path.endsWith('/') ? '/' : '');
  }

  onBack(path: string) {
    this.prefix = this.getParentPath(path);
  }

  onObjectClick(minioObject: MinioObjectWrapper) {
    minioObject.beImage ? minioObject.beChoose = !minioObject.beChoose : minioObject.beDir ? this.prefix = minioObject.name : null;
  }

  ngOnDestroy() {
    this.destroySubject$.next(null);
    this.destroySubject$.complete();
  }

  getDirClass(minioObject: MinioObjectWrapper) {
    const task = minioObject.task;
    let result = 'secondary';
    if (task) {
      switch (task.state) {
        case TaskStates.init.value:
          result = 'secondary';
          break;
        case TaskStates.to_publish.value:
          result = 'primary';
          break;
        case TaskStates.published.value:
          result = 'success';
          break;
        default:
          result = "light";
      }
    }
    return result;
  }

  private mergeObjects() {
    this.minioObjects = this.images.concat(this.dirs.content);
  }

  onDeleteTask(minioObject: MinioObjectWrapper) {
    this.commonService.confirm(() => {
      this.taskService.delete(minioObject.task.id).subscribe(() => {
        this.minioObjects = this.minioObjects.filter(v => v.task.id !== minioObject.task.id);
      });
    })
  }
}

export interface MinioObjectWrapper extends MinioObject {
  beChoose: boolean;
  task: Task;
}
