import { Component, OnInit } from '@angular/core';
import { Page } from '@yunzhi/ng-common';
import { Assert } from '@yunzhi/utils';
import { takeUntil } from 'rxjs';
import { Bucket } from 'src/entity/bucket';
import { environment } from 'src/environments/environment';
import { BucketService } from 'src/service/bucket.service';
import { BaseComponent } from 'src/share/base-component';
import {CommonService} from "../../../service/common.service";

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{
  pageData = new  Page<Bucket>();
  param = {
    page: 0, size: environment.size
  };

  constructor(private bucketService: BucketService,
              private commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
    this.bucketService.select(BucketService.pageData).pipe(takeUntil(this.ngOnDestroy$))
    .subscribe( data => {
      this.pageData = data;
    })
    this.reload();
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  reload() {
    this.bucketService.pageAction(this.param).pipe(takeUntil(this.ngOnDestroy$))
    .subscribe(data => {
      Assert.isNotNullOrUndefined(data, "接收到了null");

      this.pageData = data;
    })
  }

  onInit(bucket: string) {
    this.commonService.confirm(() => {
      this.bucketService.init(bucket);
    }, "初始化操作仅需在数据变更时执行1次");
  }
}
