import {Component, OnInit} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Page} from '@yunzhi/ng-common';
import {MyTask} from '../../../entity/my-task';
import {environment} from '../../../environments/environment';
import {FormControl, FormGroup} from "@angular/forms";
import {Account} from "../../../entity/account";
import {MyTaskService} from "../../../service/my-task.service";

@Component({
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  myTasks = new Page<MyTask>({}) as Page<MyTask>;

  params = {
    page: 0,
    size: environment.size,
    name: '',
    myTaskId: null as number,
    annotatorId: null as number,
    state: null as number,
    accountId: null as number,
  }

  formGroup = new FormGroup({
    name: new FormControl<string>(''),
    state: new FormControl<number>(null),
    myTaskId: new FormControl<number>(null),
    account: new FormControl<Account>(null),
    annotator: new FormControl<Account>(null)
  });

  constructor(private httpClient: HttpClient,
              private myTaskService: MyTaskService) {
  }

  ngOnInit(): void {
    this.reload();
  }

  reload() {
    this.myTaskService.pageOfAdmin(this.params).subscribe(data => {
      this.myTasks = data;
    })
  }

  onChangeSize($event: number) {
    this.params.size = $event;
    this.reload();
  }

  onChangePage($event: number) {
    this.params.page = $event;
    this.reload();
  }

  onQuery() {
    this.params.name = this.formGroup.get('name').value;
    this.params.myTaskId = this.formGroup.get('myTaskId').value;
    this.params.state = this.formGroup.get('state').value;
    this.params.accountId = (this.formGroup.get('account').value)?.id;
    this.params.annotatorId = (this.formGroup.get('annotator').value)?.id;
    this.reload();
  }
}
