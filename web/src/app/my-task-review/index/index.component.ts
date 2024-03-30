import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {filter, Observable, of, takeUntil} from 'rxjs';
import {Account} from 'src/entity/account';
import {MyTaskReview, MyTaskReviewStates} from 'src/entity/my-task-review';
import {environment} from 'src/environments/environment';
import {AccountService} from 'src/service/account.service';
import {MyTaskReviewService} from 'src/service/my-task-review.service';
import {BaseComponent} from 'src/share/base-component';
import {CommonService} from "../../../service/common.service";

/**
 * 任务审核 index
 */
@Component({
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit {

  taskReviewStates = MyTaskReviewStates;
  pageData = new Page<MyTaskReview>();

  formGroup = new FormGroup({
    state: new FormControl<number>(null),
    name: new FormControl<string>(''),
    account: new FormControl<Account>(null)
  });

  param = {
    page: 0, size: environment.size,
    name: '',
    state: null as number,
    accountId: null as number
  };

  states = MyTaskReviewStates;

  account: Account;

  constructor(private myTaskReviewService: MyTaskReviewService,
              private commonService: CommonService,
              private accountService: AccountService) {
    super();
  }

  ngOnInit(): void {
    this.reload();

    this.account = this.accountService.snapshot.currentUser;
    this.myTaskReviewService.select(MyTaskReviewService.pageData).pipe(takeUntil(this.ngOnDestroy$),
      filter(v => !!v))
      .subscribe(data => {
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

  reload(): void {
    this.myTaskReviewService.pageAction(this.param);
  }

  onQuery() {
    this.param.name = this.formGroup.get('name').value;
    this.param.state = this.formGroup.get('state').value;
    this.param.accountId = (this.formGroup.get('account').value)?.id;
    this.reload();
  }


  onAudit(myTaskReview: MyTaskReview) {
    let observable: Observable<MyTaskReview>;
    if (myTaskReview.state === this.taskReviewStates.init.value) {
      observable = this.myTaskReviewService.claim(myTaskReview);
    } else {
      observable = of(myTaskReview);
    }

    observable.subscribe(result => {
      const url = this.accountService.getAccountLabelStudioUrl(this.accountService.snapshot.currentUser, result.labelStudioProjectId);
      window.open(url, "_blank");
    });
  }

  onRePushToLabelStudio(myTaskReview: MyTaskReview) {
    this.commonService.confirm(() => {
      this.myTaskReviewService.rePushToLabelStudio(myTaskReview).subscribe(() => {
        this.commonService.success();
      })
    }, "仅当审核中的图片无法查看时才需要重新推送")
  }


  beShowAudit(myTaskReview: MyTaskReview): boolean {
    if (myTaskReview.state === this.taskReviewStates.done.value) {
      return false;
    } else if ([this.taskReviewStates.approving.value, this.taskReviewStates.claimed.value].includes(myTaskReview.state)) {
      return myTaskReview.account.id === this.accountService.snapshot.currentUser.id;
    } else {
      return myTaskReview.myTask.account.id !== this.accountService.snapshot.currentUser.id;
    }
  }

  beShowRePushToLabelStudio(myTaskReview: MyTaskReview) {
    if (myTaskReview.state === this.taskReviewStates.done.value) {
      return false;
    } else {
      return myTaskReview.account?.id === this.accountService.snapshot.currentUser.id;
    }
  }

  onRefresh() {
    this.reload();
  }
}
