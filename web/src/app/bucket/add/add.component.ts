import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {Bucket} from 'src/entity/bucket';
import {BucketService} from 'src/service/bucket.service';
import {CommonService} from 'src/service/common.service';
import {BaseComponent} from 'src/share/base-component';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent extends BaseComponent implements OnInit {

  form = new FormGroup({
    name: new FormControl<string>('')
  })

  constructor(private bucketService: BucketService,
              private router: Router,
              private route: ActivatedRoute,
              private commonService: CommonService) {
    super()
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    const bucket = {name: this.form.get('name').value} as Bucket;
    this.bucketService.addAction(bucket).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.onClose();
        }, '新增成功');
      }, error: () => {
        this.commonService.error(() => {
          this.onClose();
        });
      }
    });
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
