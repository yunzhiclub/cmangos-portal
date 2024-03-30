import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexComponent } from './index.component';
import { MinioObjectsIndexModule } from './index.module';
import { ApiDemoModule } from 'src/api/api.demo.module';
import { HttpClientModule } from '@angular/common/http';

describe('minio-objects -> IndexComponent', () => {
  let component: IndexComponent;
  let fixture: ComponentFixture<IndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ MinioObjectsIndexModule, HttpClientModule, ApiDemoModule ],
      teardown: {destroyAfterEach: false}
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexComponent);
    component = fixture.componentInstance;
    component.bucketName = "bucketName";
    component.prefix = "prefix";
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    // getTestScheduler().flush();
    fixture.autoDetectChanges();
  });
});
