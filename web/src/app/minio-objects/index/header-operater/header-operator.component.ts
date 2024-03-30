import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {MinioService} from '../../../../service/minio.service';
import {MinioObjectWrapper} from '../index.component';
import {BucketService} from '../../../../service/bucket.service';
import {TaskService} from '../../../../service/task.service';
import {Task} from 'src/entity/task';
import {Subject, takeUntil} from 'rxjs';
import {PrefixService} from '../../../../service/prefix.service';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {TaskStates} from 'src/share/task-state-pipe/task-status.pipe';
import {CommonService} from "../../../../service/common.service";

@Component({
  selector: 'app-header-operator',
  templateUrl: './header-operator.component.html',
  styleUrls: ['./header-operator.component.css']
})
export class HeaderOperatorComponent implements OnInit, OnDestroy {

  private destroySubject$ = new Subject<null>();

  taskStates = TaskStates;

  @Input()
  minioObjects: MinioObjectWrapper[];

  @Output() callBackMethod: EventEmitter<void> = new EventEmitter<void>();

  publishTimeController = new FormControl();

  task: Task;
  formGroup = new FormGroup({
    objectCount: new FormControl(null, [Validators.required, Validators.min(1), Validators.max(3)])
  });

  constructor(public minioService: MinioService,
              public taskService: TaskService,
              public prefixService: PrefixService,
              public bucketService: BucketService,
              public commonService: CommonService) {
  }

  ngOnInit(): void {
    this.taskService.select(TaskService.task)
      .pipe(takeUntil(this.destroySubject$))
      .subscribe(task => this.task = task);
  }

  onShowImageOnlyClick() {
    this.minioService.toggleOnShowImageOnly();
  }

  onBatchDelete(minioObjects: MinioObjectWrapper[]) {
    const chooses = minioObjects.filter(v => v.beChoose);
    const holdOn = minioObjects.filter(v => !v.beChoose && v.beImage);
    if (chooses.length > 0) {
      if (holdOn.length < 10) {
        this.commonService.confirm(() => {
          this.minioService.deleteObjectsByBucketName(this.bucketService.snapshot.bucketName, chooses.map(v => v.name))
        }, '当前保留图片' + holdOn.length + '张，确定删除选中图片？')
      } else {
        this.minioService.deleteObjectsByBucketName(this.bucketService.snapshot.bucketName, chooses.map(v => v.name))
      }
    }
  }

  // 保留所选图片
  onHoldOn(minioObjects: MinioObjectWrapper[]) {
    const chooses = minioObjects.filter(v => !v.beChoose && v.beImage);
    const holdOn = minioObjects.filter(v => v.beChoose && v.beImage);
      if (holdOn.length < 10) {
        this.commonService.confirm(() => {
          this.minioService.deleteObjectsByBucketName(this.bucketService.snapshot.bucketName, chooses.map(v => v.name))
        }, '当前保留图片' + holdOn.length + '张，确定删除其他图片？')
      } else {
        this.minioService.deleteObjectsByBucketName(this.bucketService.snapshot.bucketName, chooses.map(v => v.name))
      }
  }

  getImageSize(): number {
    return this.minioService.snapshot.images.filter(v => v.beImage).length;
  }

  getSelectImageSize(): number {
    return this.minioObjects.filter(v => v.beImage && v.beChoose).length
  }

  getNotSelectImageSize(): number {
    return this.minioObjects.filter(v => v.beImage && (v.beChoose === false)).length;
  }

  beHoldButtonDisable(): boolean {
    return this.getSelectImageSize() === 0
  }

  ngOnDestroy() {
    this.destroySubject$.next(null);
    this.destroySubject$.complete();
  }

  onPublishTask() {
    const publishTime = !!this.publishTimeController.value ? new Date(this.publishTimeController.value).getTime() : new Date().getTime();
    this.taskService.publish(this.task, publishTime).subscribe();

    this.callBackMethod.emit();
  }

  onInitDone() {
    this.taskService.initDone(this.task, +this.formGroup.get('objectCount').value, this.getImageSize()).subscribe(() => {
      this.formGroup.get('objectCount').setValue(null);
    });
  }

  beShowHeader(): boolean {
    return this.minioObjects.filter(v => v.beImage).length > 0;
  }
}
