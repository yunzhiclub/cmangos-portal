import { TestBed } from '@angular/core/testing';

import { MyTaskReviewService } from './my-task-review.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('MyTaskReviewService', () => {
  let service: MyTaskReviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(MyTaskReviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
