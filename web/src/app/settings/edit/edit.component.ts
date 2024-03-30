import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import { SettingsService } from './../../../service/settings.service';
import {filter, skip, takeUntil} from "rxjs";
import { CommonService } from 'src/service/common.service';
import { BaseComponent } from 'src/share/base-component';
import * as _ from "lodash";
import { Settings } from 'src/entity/settings';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent extends BaseComponent implements OnInit{
  id: number;
  formGroup: FormGroup;
  loadingDone = false;
  settings: Settings; 

  constructor(private router: Router,
              private route: ActivatedRoute,
              private settingsService: SettingsService,
              private commonService: CommonService
              ) {
    super();
  }

  ngOnInit(): void {
    // 获取id
    this.route.params.pipe(filter( params => params.hasOwnProperty('id')))
      .subscribe(params => {
        this.id = +params['id'];

        // 请求数据
        this.settingsService.getByIdAction(this.id);
      });

    this.initFormGroup();
    this.initData();
  }

  onSubmit() {
    // 存储值 获取id
    const settings = this.formGroup.value;
     this.settingsService.updateAction(this.id, settings).subscribe({
       next: () => {
         this.commonService.success(() => {
           this.onClose();
         }, '修改成功');
       },
       error: () => {
         this.commonService.error(() => {
           this.onClose();
         }, '修改失败');
       }
     });
  }

  onClose() {
    // 关闭
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  /**
   * 初始化表单
   */
  initFormGroup(): void {
    this.formGroup = new FormGroup({
      key: new FormControl<string>(''),
      value: new FormControl<string>('', [Validators.required]),
      descripton: new FormControl<string>('', Validators.required),
    });
  }

  /**
   * 初始化数据
   */
  initData(): void {
    this.settingsService.select(SettingsService.getById)
      .pipe(skip(1),  )
      .subscribe({
        next: (settings) => {
          if (settings) {
            this.settings = _.cloneDeep(settings);
            this.setFormGroup();
          }
        }
      });
  }

  setFormGroup(): void{
    this.formGroup.get("value").setValue(this.settings.value);
    this.formGroup.get("key").setValue(this.settings.key);
    this.formGroup.get("descripton").setValue(this.settings.descripton);
    this.loadingDone = true;
  }

}
