import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {BaseComponent} from '../../../share/base-component';
import {filter, takeUntil} from 'rxjs';
import {TaskService} from '../../../service/task.service';
import {Page} from '@yunzhi/ng-common';
import {Task} from '../../../entity/task';
import {environment} from '../../../environments/environment';
import {MinioService} from '../../../service/minio.service';
import {TaskStates} from '../../../share/task-state-pipe/task-status.pipe';
import {MinioObject} from '../../../entity/minio-object';
import {FormControl, FormGroup} from '@angular/forms';
import * as _ from 'lodash';
import {CommonService} from '../../../service/common.service';

@Component({
  selector: 'app-task-owner',
  templateUrl: './task-owner.component.html',
  styleUrls: ['./task-owner.component.css']
})
export class TaskOwnerComponent extends BaseComponent implements OnInit, OnDestroy {
  pageData = new Page<Task>();

  tasks = [] as TaskWrapper[];

  chooseDirsNum: number = 0;

  chooseImagesNum: number = 0;

  chooseAll = false;

  //生成的命令
  command: string = '';

  @ViewChild('codeBox') codeBox: ElementRef;

  param: {page: number, size: number, state: number, sort?: string} = {
    page: 0,
    size: environment.size,
    // 默认选中状态为已完成
    state: TaskStates.done.value,
    sort: 'id,asc'
  };

  // 是否显示弹窗
  isVisible = false;

  //显示指令
  shouCommand = false;

  form = new FormGroup({
    savePath: new FormControl<string>(''),
    minioAlias: new FormControl<string>(''),
    tasks: new FormControl<Task[]>([])
  });

  constructor(private taskService: TaskService, private commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
    this.taskService.select(TaskService.pageData).pipe(takeUntil(this.ngOnDestroy$), filter(v => !!v))
      .subscribe(data => {
        // data.context即是返回的所有任务 Task[]
        this.pageData = data;

        // 此代码的作用是添加beChoose
        this.tasks = this.pageData.content.map(v => {
          return {...v, ...{beChoose: false}}
        })
      });

    this.reload();
  }

  reload() {
    this.taskService.pageOfCustomer(this.param);
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  onChooseAll() {
    this.chooseAll = !this.chooseAll;
    this.tasks.forEach(v => v.beChoose = this.chooseAll);
  }

  getChooseTaskCount() {
    return this.tasks.filter(v => v.beChoose).length;
  }

  getImageCount() {
    return this.tasks.filter(v => v.beChoose).reduce((pre, next) => {
      return pre + next.imageCount
    }, 0);
  }

  onDownload() {
    this.isVisible = true;
  }

  handleOk(): void {
    this.isVisible = false;
    const savePath = this.form.get('savePath').value;
    const minioAlias = this.form.get('minioAlias').value;
    const chooseTasks = this.tasks.filter(v => v.beChoose);
    // 传数据给service
    this.command = this.taskService.generatingDownloadsString(savePath, minioAlias, chooseTasks);
    this.shouCommand = true;
    this.isVisible = true;
  }

  onCopyToClipboard(code: string) {
    this.copyToClipboard(code).then();
  }

  handleCancel(): void {
    this.isVisible = false;
    this.command = '';
  }

  async copyToClipboard(text: string): Promise<void> {
    // Navigator clipboard api needs a secure context (https)
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      // Use the 'out of viewport hidden text area' trick
      const textArea = document.createElement('textarea');
      textArea.value = text;

      // Move textarea out of the viewport so it's not visible
      textArea.style.position = 'absolute';
      textArea.style.left = '-999999px';

      document.body.prepend(textArea);
      textArea.select();

      try {
        document.execCommand('copy');
      } catch (error) {
        console.error(error);
      } finally {
        textArea.remove();
      }
    }
  }

  onBatchUpdateStateToDownloaded() {
    this.commonService.confirm(() => {
      const tasks = this.tasks.filter(v => v.beChoose);
      this.taskService.batchUpdateStateToDownloaded(tasks)
        .subscribe(() => {
          tasks.forEach(task => task.state = TaskStates.downloaded.value);
        });
      this.reload();
    }, '操作不可逆，请确认已选择的任务已完全下载到本地');
  }

  override ngOnDestroy(): void {
    super.ngOnDestroy();
    this.taskService.clearPageData();
  }
}

export interface TaskWrapper extends Task {
  beChoose: boolean;
}
