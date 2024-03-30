import { SettingsService } from './../../../service/settings.service';
import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Page } from '@yunzhi/ng-common';
import { Settings } from 'src/entity/settings';
import { BaseComponent } from 'src/share/base-component';
import {environment} from "../../../environments/environment";
import {takeUntil} from "rxjs";
import {Assert} from "@yunzhi/utils";

/**
 * 配置列表 index
 */
@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent extends BaseComponent implements OnInit {
  pageData = new Page<Settings>;
  name = new FormControl<string>('');

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  constructor(private settingsService: SettingsService) {
    super();
  }

  ngOnInit(): void {

    this.settingsService.pageAction(this.param).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        Assert.isNotNullOrUndefined(data, "接收到了null");
        this.pageData = data;
      })
    this.reload();

  }

  reload() {
    this.settingsService.select(SettingsService.pageData).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe( data => {
        this.pageData = data;
      });
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  onQuery() {
    this.param.name = this.name.value;
    this.reload();
  }
}
