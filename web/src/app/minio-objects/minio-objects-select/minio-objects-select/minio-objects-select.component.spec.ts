import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinioObjectsSelectComponent } from './minio-objects-select.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NzSelectModule } from 'ng-zorro-antd/select';

describe('MinioObjectsSelectComponent', () => {
  let component: MinioObjectsSelectComponent;
  let fixture: ComponentFixture<MinioObjectsSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MinioObjectsSelectComponent ],
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        NzSelectModule
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinioObjectsSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
