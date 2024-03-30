import { TestBed } from '@angular/core/testing';

import { MyTaskItemService } from './my-task-item.service';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('MyTaskItemService', () => {
  let service: MyTaskItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(MyTaskItemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
