import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';
import {AnnotationService} from '../../../../service/annotation.service';
import {MyTask} from '../../../../entity/my-task';
import {Annotation} from '../../../../entity/Annotation';
import {CommonService} from '../../../../service/common.service';

@Component({
  templateUrl: './admin-view.component.html',
  styleUrls: ['./admin-view.component.css']
})
export class AdminViewComponent implements OnInit {
  myTask: MyTask;
  id: number;

  constructor(private httpClient: HttpClient,
              private router: Router,
              private commonService: CommonService,
              private annotationService: AnnotationService,
              private route: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.route.params.subscribe(param => {
      this.id = +param['id'];
      this.onRefresh();
    });
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route}).then();
  }

  onRefresh() {
    this.httpClient.get<MyTask>(`/myTask/getOfAdmin/${this.id}`)
      .subscribe(data => this.myTask = data)
  }

  onDelete(annotation: Annotation) {
    this.commonService.confirm(() => {
      this.httpClient.delete(`/annotation/${annotation.id}`)
        .subscribe(() => this.onRefresh());
    })
  }
}
