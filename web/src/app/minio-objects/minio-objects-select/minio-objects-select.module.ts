import { Input, NgModule, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MinioObjectsSelectComponent } from './minio-objects-select/minio-objects-select.component';
import { ControlValueAccessor, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MinioObject } from 'src/entity/minio-object';
import { NzSelectModule } from 'ng-zorro-antd/select';



@NgModule({
  declarations: [
    MinioObjectsSelectComponent
  ],
  imports: [
    CommonModule,
    NzSelectModule,
    ReactiveFormsModule
  ],
  exports: [
    MinioObjectsSelectComponent
  ]
})
export class MinioObjectsSelectModule implements OnInit, ControlValueAccessor{
  bucketSelet = new FormControl<MinioObject>({} as MinioObject);

  @Input()  miniobut: MinioObject[]

  ngOnInit(): void {
  }

  writeValue(obj: MinioObject): void {
    if (!Array.isArray(obj)) {
      return;
    }
    this.bucketSelet.setValue(obj);
  }

  registerOnChange(fn: (bucket: MinioObject)=>void): void {
    this.bucketSelet.valueChanges.subscribe({
      next: (bucket) => {
        fn(bucket);
      }
    })
  }

  registerOnTouched(fn: any): void {
  }


}

