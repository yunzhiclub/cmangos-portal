import { Component, OnInit, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { takeUntil } from 'rxjs';
import { Bucket } from 'src/entity/bucket';
import { MinioObject } from 'src/entity/minio-object';
import { BucketService } from 'src/service/bucket.service';
import { MinioService } from 'src/service/minio.service';
import { BaseComponent } from 'src/share/base-component';

@Component({
  selector: 'app-minio-objects-select',
  templateUrl: './minio-objects-select.component.html',
  styleUrls: ['./minio-objects-select.component.css'],
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => MinioObjectsSelectComponent)}
  ]
})
export class MinioObjectsSelectComponent extends BaseComponent implements OnInit, ControlValueAccessor{
  bucketNameSelect= new FormControl<string>('');
  buckets: Bucket[] ;
  minioBuckets: MinioObject[];
  canAddBuckets: MinioObject[];

  constructor(private minioService: MinioService,
              private bucketService: BucketService){
    super()
  }

  ngOnInit(): void {
    // 获取所有的bucker
    this.bucketService.getAllBuckets().pipe(takeUntil(this.ngOnDestroy$))
    .subscribe(buckets => {
      this.buckets = buckets;

      this.canAddBuckets = this.minioBuckets?.filter(
        minioBucket => !this.buckets?.map(bucket =>
      bucket.name).includes(minioBucket.name)
    )
    })

    // 获取所有的minioBucker
    this.minioService.getAllBuckets().pipe(takeUntil(this.ngOnDestroy$))
    .subscribe (minioBuckets => {
      this.minioBuckets =minioBuckets;

      // 过滤
      this.canAddBuckets = this.minioBuckets?.filter(
        minioBucket => !this.buckets?.map(bucket =>
      bucket.name).includes(minioBucket.name)
    )
    })
  }


  writeValue(bucketName: string): void {
    if (bucketName === null) {
      return;
    }
    this.bucketNameSelect.setValue(bucketName);
  }

  registerOnChange(fn: (bucketName: string)=>void): void {
    this.bucketNameSelect.valueChanges.subscribe({
      next: (bucketName) => {
        fn(bucketName);
      }
    })
  }

  registerOnTouched(fn: any): void {
  }



}
