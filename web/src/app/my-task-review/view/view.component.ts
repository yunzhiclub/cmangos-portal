import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {filter, takeUntil} from 'rxjs';
import {MyTaskReview, MyTaskReviewStates} from 'src/entity/my-task-review';
import {MyTaskReviewService} from 'src/service/my-task-review.service';
import {BaseComponent} from 'src/share/base-component';
import {Annotation} from '../../../entity/Annotation';
import {AnnotationService} from '../../../service/annotation.service';

@Component({
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.css']
})
export class ViewComponent extends BaseComponent implements OnInit {
  public myTaskReview: MyTaskReview;
  myTaskReviewStatus = MyTaskReviewStates;
  id: number;

  constructor(private myTaskReviewService: MyTaskReviewService,
              private router: Router,
              private annotationService: AnnotationService,
              private route: ActivatedRoute) {
    super();
  }

  ngOnInit(): void {
    this.myTaskReviewService.select(MyTaskReviewService.getById)
      .pipe(takeUntil(this.ngOnDestroy$), filter(v => !!v))
      .subscribe(data => {
        this.myTaskReview = data;
        if (this.myTaskReview.state === MyTaskReviewStates.done.value) {
          this.myTaskReviewService.deleteFromLabelStudio(this.myTaskReview).subscribe();
        }
      });

    // 获取我的任务Id
    this.route.params.subscribe(param => {
      this.id = +param['id'];
      this.reload();
    });
  }

  reload() {
    this.myTaskReviewService.getById(this.id);
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route}).then();
  }

  onRefresh() {
    this.reload();
  }

  onDelete(annotation: Annotation) {
    this.annotationService.deleteFault(annotation.id);
  }

  onUpdateState(myTaskReview: MyTaskReview) {
    this.onRefresh();
    this.myTaskReviewService.updateState(myTaskReview);
  }
}
